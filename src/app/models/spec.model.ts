export type SpecType = 'new' | 'enhancement';

export interface PersonItem {
  id: string;
  name: string;
  role: string;
}

export interface ProcessInput {
  id: string;
  criteria: string;
  source: string;
  processStep: string;
}

export interface ExpectedResult {
  id: string;
  consideration: string;
  criteria: string;
  reference: string;
}

export interface ImpactingArea {
  id: string;
  layer: string;
  objectName: string;
  componentId: string;
}

export interface TestCaseItem {
  id: string;
  stage: 'Functional' | 'Integration' | 'Regression';
  scenario: string;
  testData: string;
  expectedResult: string;
}

export interface DbChangeItem {
  id: string;
  type: 'DDL' | 'DML' | 'Index' | 'Sequence';
  action: string;
  tableName: string;
  description: string;
}

export interface OperationalSupportItem {
  id: string;
  component: string;
  changeType: string;
  owner: string;
}

export interface OpenIssue {
  id: string;
  issue: string;
  responsibility: string;
  targetDate: string;
}

export interface SpecData {
  specType: SpecType;
  projectTitle: string;
  companyName: string;
  documentSubtitle: string;
  version: string;
  approvals: PersonItem[];
  introduction: string;
  businessNeed: string;
  currentSituation: string;
  proposedChanges: string;
  scopeIn: string;
  scopeOut: string;
  assumptions: string;
  processInputs: ProcessInput[];
  expectedResults: ExpectedResult[];
  impactingAreas: ImpactingArea[];
  technicalApproach: string;
  operationalSupport: OperationalSupportItem[];
  dbChanges: DbChangeItem[];
  dbScripts: string;
  dbPackageChanges: string;
  testCasesList: TestCaseItem[];
  securityCompliance: string;
  openIssues: OpenIssue[];
  addendum: string;
}

export const INITIAL_SPEC: SpecData = {
  specType: 'new',
  projectTitle: "NEW PROJECT SPECIFICATION",
  companyName: "",
  documentSubtitle: "",
  version: "1.0",
  approvals: [],
  introduction: "",
  businessNeed: "",
  currentSituation: "",
  proposedChanges: "",
  scopeIn: "",
  scopeOut: "",
  assumptions: "",
  processInputs: [],
  expectedResults: [],
  impactingAreas: [],
  technicalApproach: "",
  operationalSupport: [],
  dbChanges: [],
  dbScripts: "",
  dbPackageChanges: "",
  testCasesList: [],
  securityCompliance: "",
  openIssues: [],
  addendum: ""
};
