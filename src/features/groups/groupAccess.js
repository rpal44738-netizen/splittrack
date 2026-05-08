/**
 * Returns true when uid is the group creator/owner.
 *
 * @param {object} group
 * @param {string} uid
 */
export const isGroupOwner = (group, uid) => group.userId === uid;

/**
 * Returns true when uid appears in the group's memberIds array.
 * Guards against missing / non-array memberIds safely.
 *
 * @param {object} group
 * @param {string} uid
 */
export const isGroupMember = (group, uid) =>
  Array.isArray(group.memberIds) && group.memberIds.includes(uid);

/**
 * Returns true when uid can access the group (owner OR listed member).
 *
 * @param {object} group
 * @param {string} uid
 */
export const canAccessGroup = (group, uid) =>
  isGroupOwner(group, uid) || isGroupMember(group, uid);

/**
 * Returns true when uid can read an expense.
 * An expense is accessible if the user owns it, or if it belongs to an
 * accessible group (groupId present in the accessibleGroupIds Set).
 *
 * @param {object} expense
 * @param {Set<string>} accessibleGroupIds
 */
export const canAccessExpense = (expense, accessibleGroupIds) =>
  !expense.groupId ||
  expense.groupId === "" ||
  accessibleGroupIds.has(expense.groupId);
