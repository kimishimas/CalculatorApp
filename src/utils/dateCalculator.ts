import { 
  addDays, 
  addHours, 
  addMinutes, 
  differenceInDays, 
  differenceInHours,
  differenceInMinutes,
  format,
  parse,
  isValid
} from 'date-fns';

export type DateCalculationType = 
  | 'add-days'
  | 'subtract-days'
  | 'add-hours'
  | 'subtract-hours'
  | 'add-minutes'
  | 'subtract-minutes'
  | 'days-between'
  | 'hours-between'
  | 'minutes-between';

export interface DateCalculationResult {
  result: string;
  description: string;
}

/**
 * Add or subtract days from a date
 */
export function calculateDays(date: Date, days: number, operation: 'add' | 'subtract'): DateCalculationResult {
  const amount = operation === 'add' ? days : -days;
  const resultDate = addDays(date, amount);
  
  return {
    result: format(resultDate, 'yyyy-MM-dd (EEE)'),
    description: `${format(date, 'yyyy-MM-dd')} ${operation === 'add' ? '+' : '-'} ${Math.abs(days)} days`
  };
}

/**
 * Add or subtract hours from a date/time
 */
export function calculateHours(date: Date, hours: number, operation: 'add' | 'subtract'): DateCalculationResult {
  const amount = operation === 'add' ? hours : -hours;
  const resultDate = addHours(date, amount);
  
  return {
    result: format(resultDate, 'yyyy-MM-dd HH:mm:ss'),
    description: `${format(date, 'HH:mm:ss')} ${operation === 'add' ? '+' : '-'} ${Math.abs(hours)} hours`
  };
}

/**
 * Add or subtract minutes from a date/time
 */
export function calculateMinutes(date: Date, minutes: number, operation: 'add' | 'subtract'): DateCalculationResult {
  const amount = operation === 'add' ? minutes : -minutes;
  const resultDate = addMinutes(date, amount);
  
  return {
    result: format(resultDate, 'yyyy-MM-dd HH:mm:ss'),
    description: `${format(date, 'HH:mm:ss')} ${operation === 'add' ? '+' : '-'} ${Math.abs(minutes)} minutes`
  };
}

/**
 * Calculate difference in days between two dates
 */
export function calculateDaysBetween(startDate: Date, endDate: Date): DateCalculationResult {
  const days = differenceInDays(endDate, startDate);
  
  return {
    result: `${Math.abs(days)} days`,
    description: `From ${format(startDate, 'yyyy-MM-dd')} to ${format(endDate, 'yyyy-MM-dd')}`
  };
}

/**
 * Calculate difference in hours between two dates
 */
export function calculateHoursBetween(startDate: Date, endDate: Date): DateCalculationResult {
  const hours = differenceInHours(endDate, startDate);
  
  return {
    result: `${Math.abs(hours)} hours`,
    description: `From ${format(startDate, 'HH:mm')} to ${format(endDate, 'HH:mm')}`
  };
}

/**
 * Calculate difference in minutes between two dates
 */
export function calculateMinutesBetween(startDate: Date, endDate: Date): DateCalculationResult {
  const minutes = differenceInMinutes(endDate, startDate);
  
  return {
    result: `${Math.abs(minutes)} minutes`,
    description: `From ${format(startDate, 'HH:mm')} to ${format(endDate, 'HH:mm')}`
  };
}

/**
 * Parse date string in various formats
 */
export function parseDate(dateString: string): Date | null {
  // Try different date formats
  const formats = [
    'yyyy-MM-dd',
    'yyyy/MM/dd',
    'MM/dd/yyyy',
    'dd/MM/yyyy',
    'yyyy-MM-dd HH:mm:ss',
    'yyyy-MM-dd HH:mm'
  ];
  
  for (const formatString of formats) {
    try {
      const parsed = parse(dateString, formatString, new Date());
      if (isValid(parsed)) {
        return parsed;
      }
    } catch {
      continue;
    }
  }
  
  // Try native Date parsing as fallback
  const nativeDate = new Date(dateString);
  if (isValid(nativeDate)) {
    return nativeDate;
  }
  
  return null;
}

/**
 * Validate if a string is a valid number
 */
export function isValidNumber(value: string): boolean {
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}
