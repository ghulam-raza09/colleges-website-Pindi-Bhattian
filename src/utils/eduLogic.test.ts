import test from 'node:test';
import assert from 'node:assert/strict';
import { INSTITUTIONS, PROGRAMS, STAFF_DIRECTORY } from '../data/pindiBhattianData';
import {
  calculateMeritAssessment,
  filterInstitutions,
  filterPrograms,
  filterStaffMembers,
  toggleCompareSelection,
  validateInquiryForm,
} from './eduLogic';

test('filterInstitutions filters correctly by quickHero and category', () => {
  const tevtaOnly = filterInstitutions(INSTITUTIONS, {
    category: 'All',
    genderWing: 'All',
    programLevel: 'All',
    quickHero: 'Technical / TEVTA',
    searchQuery: '',
  });
  assert.equal(tevtaOnly.length, 1);
  assert.equal(tevtaOnly[0].id, 'tevta-pb');

  const degreeColleges = filterInstitutions(INSTITUTIONS, {
    category: 'All',
    genderWing: 'All',
    programLevel: 'All',
    quickHero: 'Degree',
    searchQuery: '',
  });
  assert.equal(degreeColleges.length, 4);

  const sukhekiTransport = filterInstitutions(INSTITUTIONS, {
    category: 'All',
    genderWing: 'All',
    programLevel: 'All',
    quickHero: 'All',
    searchQuery: 'Sukheki',
  });
  assert.equal(sukhekiTransport.length, 5);
});

test('filterPrograms filters by track tab and search keyword', () => {
  const technical = filterPrograms(PROGRAMS, 'Technical & DAE', '');
  assert.equal(technical.length, 3);
  assert.ok(technical.every((p) => p.affiliation.includes('PBTE')));

  const solar = filterPrograms(PROGRAMS, 'All', 'Solar');
  assert.equal(solar.length, 1);
  assert.equal(solar[0].id, 'prog-tevta-solar');
});

test('toggleCompareSelection enforces 3-institution limit and toggles cleanly', () => {
  let state = toggleCompareSelection([], 'tevta-pb', 3);
  assert.deepEqual(state.nextIds, ['tevta-pb']);
  assert.equal(state.limitReached, false);

  state = toggleCompareSelection(['tevta-pb', 'punjab-pb', 'superior-pb'], 'govt-grad-boys', 3);
  assert.equal(state.limitReached, true);
  assert.equal(state.nextIds.length, 3);

  state = toggleCompareSelection(['tevta-pb', 'punjab-pb'], 'tevta-pb', 3);
  assert.deepEqual(state.nextIds, ['punjab-pb']);
  assert.equal(state.limitReached, false);
});

test('calculateMeritAssessment validates bounds and classifies distinction tiers', () => {
  const bad = calculateMeritAssessment(1250, 1100);
  assert.equal(bad.ok, false);

  const distinction = calculateMeritAssessment(935, 1100);
  assert.equal(distinction.ok, true);
  if (distinction.ok) {
    assert.equal(distinction.result.percentage, 85);
    assert.match(distinction.result.bandLabel, /Distinction/);
  }
});

test('validateInquiryForm validates required fields and Pakistani phone format', () => {
  const invalid = validateInquiryForm({
    studentName: 'A',
    phone: '12345',
    institutionId: '',
    preferredProgram: '',
    villageOrRoute: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.studentName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.institutionId);
  assert.ok(invalid.errors.preferredProgram);

  const valid = validateInquiryForm({
    studentName: 'Hamza Tariq',
    phone: '0300-1234567',
    institutionId: 'punjab-pb',
    preferredProgram: 'ICS (Computer Science)',
    villageOrRoute: 'Sukheki',
  });
  assert.equal(valid.valid, true);
});

test('filterStaffMembers filters by campus, role category, and search query', () => {
  const principalsAndVps = filterStaffMembers(STAFF_DIRECTORY, {
    institutionId: 'All',
    roleCategory: 'Principal & Vice Principal',
    department: 'All',
    searchQuery: '',
  });
  assert.equal(principalsAndVps.length, 10);

  const tevtaAll = filterStaffMembers(STAFF_DIRECTORY, {
    institutionId: 'tevta-pb',
    roleCategory: 'All',
    department: 'All',
    searchQuery: '',
  });
  assert.equal(tevtaAll.length, 5);

  const solarInstructor = filterStaffMembers(STAFF_DIRECTORY, {
    institutionId: 'All',
    roleCategory: 'Department Teachers',
    department: 'All',
    searchQuery: 'Solar',
  });
  assert.equal(solarInstructor.length, 1);
  assert.equal(solarInstructor[0].id, 'staff-tevta-teacher-solar');
});
