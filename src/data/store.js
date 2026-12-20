[Earlier content for src/data/store.js (4947 chars, already written to disk). The module surface below may not show every signature you need — re-read with read_file before editing this file again, OR before importing/calling anything from it in another file. Do not recreate it from scratch and do not guess a function's parameters from memory.
Module surface:
import AsyncStorage from '@react-native-async-storage/async-storage';
export const STORAGE_KEYS = {
export const LOSS_CODES = [
export const MACHINE_IDS = [
export const SHIFTS = ['A', 'B'];
export const ROLES = [
export function id();
export function nowIso();
export function datePart(iso);
export function load(key, def);
export function save(key, value);
export class Store {
  constructor();
  get users();
  get machines();
  get shifts();
  get lossCodes();
  get parts();
  get operations();
  get productionLogs();
  get lossRecords();
  get setupAudits();
  get rfidAudits();
  get adherenceAudits();
  get correctiveActions();
  get settings();
  get currentUser();
  set currentUser(u);
  login(username, password);
  logout();
  isAuthenticated();
  can(permission);
  saveProduction(draft);
  saveLoss(draft);
  saveSetupAudit(draft);
  saveRfidAudit(draft);
  saveAdherenceAudit(draft);
  saveCorrectiveAction(draft);
  updateCorrectiveActionStatus(id, status, actorId, remarks);
  getDashboardSummary();
  getProductionLogs(filters);
  getLossRecords(filters);
  getRepeatIssues(windowDays);
  exportToSheets();
}]