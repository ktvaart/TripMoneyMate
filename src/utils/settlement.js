/**
 * 최소 거래 횟수 정산 알고리즘
 * @param {Array} expenses - 경비 목록
 * @param {Array} participants - 참가자 목록
 * @returns {Array} - 정산 결과 [{from, to, amount}]
 */
export const calculateSettlement = (expenses, participants) => {
  const balances = {};
  participants.forEach((p) => {
    balances[p] = 0;
  });

  expenses.forEach((expense) => {
    const { payer, amount, beneficiaries } = expense;
    const splitAmount = amount / beneficiaries.length;

    balances[payer] = (balances[payer] || 0) + amount;
    beneficiaries.forEach((b) => {
      balances[b] = (balances[b] || 0) - splitAmount;
    });
  });

  const creditors = [];
  const debtors = [];
  Object.entries(balances).forEach(([person, balance]) => {
    if (balance > 0.01) {
      creditors.push({ person, amount: balance });
    } else if (balance < -0.01) {
      debtors.push({ person, amount: -balance });
    }
  });

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(debtor.amount, creditor.amount);

    if (amount > 0.01) {
      settlements.push({
        from: debtor.person,
        to: creditor.person,
        amount: Math.round(amount),
      });
    }

    debtor.amount -= amount;
    creditor.amount -= amount;
    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return settlements;
};

/**
 * 참가자별 총 지출 계산
 */
export const getSpendingByPerson = (expenses, participants) => {
  const spending = {};
  participants.forEach((p) => {
    spending[p] = 0;
  });

  expenses.forEach((expense) => {
    spending[expense.payer] = (spending[expense.payer] || 0) + expense.amount;
  });

  return Object.entries(spending).map(([name, amount]) => ({ name, amount }));
};

/**
 * 카테고리별 지출 계산
 */
export const getSpendingByCategory = (expenses) => {
  const spending = {};
  expenses.forEach((expense) => {
    spending[expense.category] =
      (spending[expense.category] || 0) + expense.amount;
  });

  return Object.entries(spending).map(([category, amount]) => ({
    category,
    amount,
  }));
};
