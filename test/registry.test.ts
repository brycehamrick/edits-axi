import { describe, expect, it } from 'vitest';
import { MCP_RESOURCES, TOOL_CATEGORIES, TOOL_SPECS, TOOLS_BY_CATEGORY } from '../src/data/tools.js';

describe('tool registry', () => {
  it('covers all 280 Edits MCP tools across 18 categories', () => {
    expect(TOOL_SPECS.length).toBe(280);
    expect(TOOL_CATEGORIES.length).toBe(18);
    expect(MCP_RESOURCES.length).toBe(4);
    const total = [...TOOLS_BY_CATEGORY.values()].reduce((acc, list) => acc + list.length, 0);
    expect(total).toBe(280);
  });

  it('flags all 10 dryRun-capable tools', () => {
    const dryRunTools = TOOL_SPECS.filter((t) => t.dryRun).map((t) => t.name).sort();
    expect(dryRunTools).toEqual([
      'addTransition',
      'applyEffect',
      'applyFilter',
      'applyLUT',
      'applyTextPreset',
      'setBeatDensity',
      'setCaptionStyle',
      'setEmphasis',
      'setMask',
      'setTextAnimation',
    ]);
  });

  it('flags deprecated reflection-crash tools', () => {
    const deprecated = TOOL_SPECS.filter((t) => t.deprecated).map((t) => t.name).sort();
    expect(deprecated).toEqual(['dragSpeedPanelCurve', 'selectSpeedPanelPreset']);
  });
});
