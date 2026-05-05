import { Injectable, signal } from '@angular/core';
import { INITIAL_SPEC, SpecData, SpecType } from '../models/spec.model';

@Injectable({
  providedIn: 'root'
})
export class SpecService {
  private _spec = signal<SpecData>(INITIAL_SPEC);
  readonly spec = this._spec.asReadonly();

  updateField<K extends keyof SpecData>(field: K, value: SpecData[K]) {
    this._spec.update(s => ({ ...s, [field]: value }));
  }

  setSpecType(type: SpecType) {
    this._spec.update(s => ({ 
      ...s, 
      specType: type,
      projectTitle: type === 'new' ? 'NEW PROJECT SPECIFICATION' : 'FIX / ENHANCEMENT SPECIFICATION'
    }));
  }

  addListItem(field: keyof SpecData) {
    const s = this._spec();
    let newItem: any = null;
    const id = crypto.randomUUID();

    if (field === 'approvals') newItem = { id, name: '', role: '' };
    else if (field === 'processInputs') newItem = { id, criteria: '', source: '', processStep: '' };
    else if (field === 'expectedResults') newItem = { id, consideration: '', criteria: '', reference: '' };
    else if (field === 'impactingAreas') newItem = { id, layer: '', objectName: '', componentId: '' };
    else if (field === 'dbChanges') newItem = { id, type: 'DDL', action: '', tableName: '', description: '' };
    else if (field === 'operationalSupport') newItem = { id, component: '', changeType: '', owner: '' };
    else if (field === 'testCasesList') newItem = { id, stage: 'Functional', scenario: '', testData: '', expectedResult: '' };
    else if (field === 'openIssues') newItem = { id, issue: '', responsibility: '', targetDate: '' };

    if (newItem) {
      this._spec.update(s => ({
        ...s,
        [field]: [...(s[field] as any[]), newItem]
      }));
    }
  }

  updateListItem(field: keyof SpecData, id: string, key: string, value: any) {
    this._spec.update(s => ({
      ...s,
      [field]: (s[field] as any[]).map(item => item.id === id ? { ...item, [key]: value } : item)
    }));
  }

  removeListItem(field: keyof SpecData, id: string) {
    this._spec.update(s => ({
      ...s,
      [field]: (s[field] as any[]).filter(item => item.id !== id)
    }));
  }
}
