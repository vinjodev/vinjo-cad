import { describe, it, expect } from 'vitest';
import { analyzePrompt, generateSCAD } from '../lib/vinjo-engine';

describe('Vinjo Engine', () => {
  describe('analyzePrompt', () => {
    it('should correctly identify a desk organizer project', () => {
      const result = analyzePrompt('Create a desk organizer with three slots');
      expect(result.name).toBe('Desk Organizer');
      expect(result.parts).toContain('Main Base');
      expect(result.parts.length).toBeGreaterThan(1);
    });

    it('should correctly identify a keyboard case project', () => {
      const result = analyzePrompt('I need a 65% keyboard case');
      expect(result.name).toBe('Keyboard Case');
      expect(result.parts).toContain('Bottom Case');
    });

    it('should fall back to generic project for unknown prompts', () => {
      const result = analyzePrompt('Something random');
      expect(result.name).toContain('Something random');
      expect(result.parts).toEqual(['Part A', 'Part B']);
    });
  });

  describe('generateSCAD', () => {
    it('should generate valid SCAD module matching part name', () => {
      const partName = 'Main Base';
      const code = generateSCAD(partName);
      expect(code).toContain('module Main_Base()');
      expect(code).toContain('cube');
      expect(code).toContain('Main_Base();');
    });
  });
});
