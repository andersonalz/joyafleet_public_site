import { forwardPublicSubmission } from '../../../lib/public-submission';

export function POST(request: Request) {
  return forwardPublicSubmission(request, '/public/demo-requests', 32_768);
}
