import test from 'node:test';
import assert from 'node:assert';
import { determineModuleTwo } from './utils.mjs';

test('determineModuleTwo boundary values', () => {
    // Rationale: Requires simple test cases for values 59, 60, and 61 to confirm the >= comparison logic.

    assert.strictEqual(determineModuleTwo(59), 'M2E', '59 should return M2E (Below threshold)');
    assert.strictEqual(determineModuleTwo(60), 'M2H', '60 should return M2H (At threshold)');
    assert.strictEqual(determineModuleTwo(61), 'M2H', '61 should return M2H (Above threshold)');
});
