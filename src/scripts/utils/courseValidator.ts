// src/scripts/utils/courseValidator.ts

/**
 * Kontrollerar att ett kurs-id börjar med "WCE-"
 * @param id string
 * @returns boolean
 */
export function isValidCourseId(id: string): boolean {
    if (!id) return false;
    return id.startsWith('WCE-');
  }
  
  /**
   * Kontrollerar att kursens längd är minst 1 dag
   * @param days number
   * @returns boolean
   */
  export function isValidCourseDays(days: number): boolean {
    return days > 0;
  }