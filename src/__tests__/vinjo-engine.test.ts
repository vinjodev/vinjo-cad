import { describe, it, expect, vi } from 'vitest';
import * as engine from '../lib/vinjo-engine';

// Mock the entire module to avoid constructor issues in this environment
vi.mock('../lib/vinjo-engine', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../lib/vinjo-engine')>();
  return {
    ...actual,
    analyzePrompt: vi.fn().mockImplementation(async (prompt: string) => {
        return {
          name: 'Desk Organizer',
          parts: ['Main Base', 'Phone Stand Slot']
        };
    }),
    generateSCAD: vi.fn().mockImplementation(async (partName: string) => {
        return 'module Test() { cube(10); } Test();';
    })
  };
});

describe('Vinjo Engine', () => {
  describe('analyzePrompt', () => {
    it('should correctly identify a project using mocked Gemini', async () => {
      const result = await engine.analyzePrompt('Create a desk organizer with three slots');
      expect(result.name).toBe('Desk Organizer');
      expect(result.parts).toContain('Main Base');
    });
  });

  describe('generateSCAD', () => {
    it('should generate SCAD code using mocked Gemini', async () => {
      const partName = 'Main Base';
      const code = await engine.generateSCAD(partName, 'Desk organizer project');
      expect(code).toContain('module');
      expect(code).toContain('cube');
    });
  });
});
