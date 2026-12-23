import test from 'ava';

import swagger from '../swagger.json';

// The generated client silently drops any field missing from swagger.json, and callers of the
// standalone bundle aren't type checked, so a sync from an outdated api loses data without an error.
test('started session accepts the organization id', (t) => {
  t.is(swagger.definitions.StartedSessionV1.properties.organization_id?.type, 'string');
});
