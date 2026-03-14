// src/scripts/utils/courseValidator.test.ts
import { describe, it, expect } from 'vitest';
import { isValidCourseId, isValidCourseDays } from './courseValidator.js';
describe('Course Validator TDD', () => {
    // Test för Kurs-ID
    it('ska godkänna ett ID som börjar med WCE-', () => {
        expect(isValidCourseId('WCE-101')).toBe(true);
    });
    it('ska underkänna ett ID som saknar WCE-', () => {
        expect(isValidCourseId('101-HTML')).toBe(false);
    });
    // Test för Antal Dagar
    it('ska godkänna antal dagar om det är större än 0', () => {
        expect(isValidCourseDays(3)).toBe(true);
    });
    it('ska underkänna antal dagar om det är 0 eller mindre', () => {
        expect(isValidCourseDays(0)).toBe(false);
        expect(isValidCourseDays(-5)).toBe(false);
    });
});
