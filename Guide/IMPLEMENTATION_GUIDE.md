# Student Form & Profile Setup Implementation Guide

This document contains all the code changes needed to implement the requested features.

## FILES CREATED ✅

1. `/src/utils/academicYear.ts` - Academic year calculation utilities
2. `/src/utils/dateHelpers.ts` - Date dropdown helper functions

## CHANGES NEEDED

### 1. Update StudentForm.tsx imports (Lines 1-13)

Replace:
```typescript
import * as ImagePicker from 'expo-image-picker';
import { Input, Select, SelectOption, Button, Avatar } from '../ui';
import { Camera, User, School, FileText, Heart, Ruler, Users, MapPin, Wallet, StickyNote } from 'lucide-react-native';
```

With:
```typescript
import { Input, Select, SelectOption, Button } from '../ui';
import { User, School, FileText, Heart, Ruler, Users, MapPin, Wallet } from 'lucide-react-native';
import { getDayOptions, getMonthOptions, getYearOptions, formatDateToISO, parseISODate } from '../../utils/dateHelpers';
```

### 2. Add date state variables in StudentForm (after line 30)

```typescript
const [birthDay, setBirthDay] = useState<string>('');
const [birthMonth, setBirthMonth] = useState<string>('');
const [birthYear, setBirthYear] = useState<string>('');
```

### 3. Initialize date states from initialData (in defaultValues useEffect)

```typescript
useEffect(() => {
  if (initialData?.birthDate) {
    const { day, month, year } = parseISODate(initialData.birthDate);
    setBirthDay(day);
    setBirthMonth(month);
    setBirthYear(year);
  }
}, [initialData]);
```

### 4. Add auto-fill register name logic (after watch setup)

```typescript
const studentFullName = watch('studentFullName');

useEffect(() => {
  // Auto-fill register name from full name
  if (studentFullName && mode === 'add') {
    setValue('registerName', studentFullName);
  }
}, [studentFullName, mode, setValue]);
```

### 5. Remove photo section (Delete lines 191-203)

Delete entire photo section including:
- TouchableOpacity with Avatar
- pickImage function (lines 91-114)
- photoUri state variable

### 6. Remove Additional Notes section (Delete lines 649-668)

Delete the entire Section 9 - Additional Notes

### 7. Update Mother Tongue field (Replace lines 430-443)

Replace Input with Select:
```typescript
<Controller
  control={control}
  name="motherTongue"
  render={({ field: { onChange, value } }) => (
    <Select
      label="Mother Tongue"
      value={value || 'Marathi'}
      options={[
        { label: 'Marathi', value: 'Marathi' },
        { label: 'Hindi', value: 'Hindi' },
      ]}
      onChange={onChange}
      error={errors.motherTongue?.message}
      required
    />
  )}
/>
```

### 8. Replace Birth Date input (Replace lines 399-413)

Replace single input with three dropdowns:
```typescript
<Text className="text-sm font-medium text-gray-700 mb-2">
  Birth Date (DD-MM-YYYY) <Text className="text-red-500">*</Text>
</Text>
<View className="flex-row space-x-2 mb-4">
  <View className="flex-1">
    <Select
      label="Day"
      value={birthDay}
      options={getDayOptions(birthMonth, birthYear).map(d => ({
        label: d.toString(),
        value: d.toString()
      }))}
      onChange={(value) => {
        setBirthDay(value);
        if (value && birthMonth && birthYear) {
          setValue('birthDate', formatDateToISO(value, birthMonth, birthYear));
        }
      }}
      required
    />
  </View>
  <View className="flex-1">
    <Select
      label="Month"
      value={birthMonth}
      options={getMonthOptions()}
      onChange={(value) => {
        setBirthMonth(value);
        if (birthDay && value && birthYear) {
          setValue('birthDate', formatDateToISO(birthDay, value, birthYear));
        }
      }}
      required
    />
  </View>
  <View className="flex-1">
    <Select
      label="Year"
      value={birthYear}
      options={getYearOptions().map(y => ({
        label: y.toString(),
        value: y.toString()
      }))}
      onChange={(value) => {
        setBirthYear(value);
        if (birthDay && birthMonth && value) {
          setValue('birthDate', formatDateToISO(birthDay, birthMonth, value));
        }
      }}
      required
    />
  </View>
</View>
```

### 9. Update Division field to dropdown (Replace lines 278-293)

```typescript
<View className="flex-1">
  <Controller
    control={control}
    name="division"
    render={({ field: { onChange, value } }) => (
      <Select
        label="Division"
        value={value}
        options={[
          { label: 'A', value: 'A' },
          { label: 'B', value: 'B' },
          { label: 'C', value: 'C' },
          { label: 'D', value: 'D' },
        ]}
        onChange={onChange}
        error={errors.division?.message}
        required
        editable={mode === 'add'}
      />
    )}
  />
</View>
```

### 10. Make fields optional - Update labels

#### Caste (Line 464):
```typescript
label="Caste (Optional)"
// Remove: required prop
```

#### Height (Line 503):
```typescript
label="Height (cm) (Optional)"
// Remove: required prop
```

#### Weight (Line 521):
```typescript
label="Weight (kg) (Optional)"
// Remove: required prop
```

#### Address (Line 614):
```typescript
label="Full Address (Optional)"
// Remove: required prop
```

### 11. Update TeacherForm.tsx

#### Add imports:
```typescript
import { Select, SelectOption } from '../ui/Select';
import { calculateCurrentAcademicYear, getAcademicYearOptions } from '../../utils/academicYear';
```

#### Replace Academic Year field (Lines 143-156):
```typescript
<Controller
  control={control}
  name="academicYear"
  render={({ field: { onChange, value } }) => (
    <Select
      label="Academic Year"
      value={value}
      options={getAcademicYearOptions().map(year => ({
        label: year,
        value: year
      }))}
      onChange={onChange}
      error={errors.academicYear?.message}
      required
    />
  )}
/>
```

#### Update default value (Line 38):
```typescript
academicYear: defaultValues?.academicYear || calculateCurrentAcademicYear(),
```

#### Replace Division field (Lines 126-140):
```typescript
<View className="flex-1">
  <Controller
    control={control}
    name="division"
    render={({ field: { onChange, value } }) => (
      <Select
        label="Division (Optional)"
        value={value}
        options={[
          { label: 'A', value: 'A' },
          { label: 'B', value: 'B' },
          { label: 'C', value: 'C' },
          { label: 'D', value: 'D' },
        ]}
        onChange={onChange}
        error={errors.division?.message}
      />
    )}
  />
</View>
```

### 12. Update FilterControls.tsx

Change line 31 to ensure "All Divisions" is default:
```typescript
division: '', // This already defaults to "All Divisions" - no change needed
```

The filter is already correctly set up!

## Testing Checklist

- [ ] Mother tongue defaults to Marathi
- [ ] Register name auto-fills from full name
- [ ] Register name can be manually edited
- [ ] Date dropdowns show correct days per month
- [ ] Date dropdowns handle leap years
- [ ] Date saves in YYYY-MM-DD format
- [ ] Optional fields can be left empty
- [ ] Photo section removed
- [ ] Notes section removed
- [ ] Division dropdown shows A, B, C, D
- [ ] Academic year calculates correctly based on current date
- [ ] Filter defaults to "All Divisions"

## Notes

- Existing student records may need date migration if stored in different format
- Mother tongue field now restricted to Hindi/Marathi only
- Division restricted to A-D options
