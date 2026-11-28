#!/usr/bin/env bash
# Deploys infra/cloudfront-redirects.js as a CloudFront Function and attaches
# it to the distribution's default behaviour as the viewer-request function.
# Run by .github/workflows/deploy.yml after the S3 sync, using the same AWS
# credentials. Safe to re-run: it updates in place and skips the association
# if it is already there.
set -euo pipefail

DIST_ID="${CLOUDFRONT_DISTRIBUTION_ID:?set CLOUDFRONT_DISTRIBUTION_ID}"
FN_NAME="bannister-redirects"
CODE="infra/cloudfront-redirects.js"
CONFIG="Comment=Bannister non-www and moved-URL 301s,Runtime=cloudfront-js-2.0"

if aws cloudfront describe-function --name "$FN_NAME" >/dev/null 2>&1; then
  etag=$(aws cloudfront describe-function --name "$FN_NAME" --query ETag --output text)
  aws cloudfront update-function --name "$FN_NAME" --if-match "$etag" \
    --function-config "$CONFIG" --function-code "fileb://$CODE" >/dev/null
  echo "Updated function $FN_NAME"
else
  aws cloudfront create-function --name "$FN_NAME" \
    --function-config "$CONFIG" --function-code "fileb://$CODE" >/dev/null
  echo "Created function $FN_NAME"
fi

etag=$(aws cloudfront describe-function --name "$FN_NAME" --query ETag --output text)
aws cloudfront publish-function --name "$FN_NAME" --if-match "$etag" >/dev/null
fn_arn=$(aws cloudfront describe-function --name "$FN_NAME" --stage LIVE \
  --query FunctionSummary.FunctionMetadata.FunctionARN --output text)
echo "Published $fn_arn"

aws cloudfront get-distribution-config --id "$DIST_ID" > /tmp/dist.json
dist_etag=$(jq -r .ETag /tmp/dist.json)
current=$(jq -r '[.DistributionConfig.DefaultCacheBehavior.FunctionAssociations.Items // [] | .[] | select(.EventType=="viewer-request") | .FunctionARN] | first // ""' /tmp/dist.json)

if [ "$current" = "$fn_arn" ]; then
  echo "Already attached to $DIST_ID as viewer-request. Done."
  exit 0
fi
if [ -n "$current" ]; then
  # Another viewer-request function is attached (only one is allowed). Do not
  # replace it blindly: it may be doing something else, like index rewrites.
  echo "::warning::Distribution $DIST_ID already has a different viewer-request function ($current). Not replacing it. Merge the redirect logic into that function by hand."
  exit 0
fi

jq --arg arn "$fn_arn" '.DistributionConfig
  | .DefaultCacheBehavior.FunctionAssociations.Items = ((.DefaultCacheBehavior.FunctionAssociations.Items // []) + [{"FunctionARN": $arn, "EventType": "viewer-request"}])
  | .DefaultCacheBehavior.FunctionAssociations.Quantity = (.DefaultCacheBehavior.FunctionAssociations.Items | length)' \
  /tmp/dist.json > /tmp/dist-config.json

aws cloudfront update-distribution --id "$DIST_ID" --if-match "$dist_etag" \
  --distribution-config file:///tmp/dist-config.json >/dev/null
echo "Attached $FN_NAME to $DIST_ID (viewer-request). CloudFront takes a few minutes to roll it out."
