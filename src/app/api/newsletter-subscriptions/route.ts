import { forwardPublicSubmission } from '../../../lib/public-submission';

export function POST(request: Request) {
  return forwardPublicSubmission(request, '/public/newsletter-subscriptions', 4096);
}
