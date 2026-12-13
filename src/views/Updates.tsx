/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { Terminal } from 'lucide-react';
import { IndexPage } from '../components/IndexPage';
import { UPDATES_INDEX_CONTENT } from '../content/index-pages';
import type { ContentDocument } from '../content/site-contract';
import { RELEASE_UPDATES, type UpdateRelease } from '../content/updates';
import { UpdatesOverviewClient } from '../components/UpdatesOverviewClient';

export default function Updates({ document = UPDATES_INDEX_CONTENT, releases = RELEASE_UPDATES }: {
  document?: ContentDocument;
  releases?: UpdateRelease[];
}) {
  return (
    <IndexPage document={document} fallback={UPDATES_INDEX_CONTENT} listId="releases" icon={<Terminal size={14} className="text-amber-400" />}>
      <UpdatesOverviewClient releases={releases} section={document.sections.find(({ id }) => id === 'releases')} />
    </IndexPage>
  );
}
