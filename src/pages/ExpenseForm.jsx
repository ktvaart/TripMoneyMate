import { useState } from 'react';
import Modal from '../components/Modal';
import { CATEGORIES, generateId } from '../utils/constants';

export default function ExpenseForm({
  isOpen,
  onClose,
  participants,
  onSubmit,
}) {
  const [payer, setPayer] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [memo, setMemo] = useState('');
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [selectAll, setSelectAll] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!payer || !amount) return;

    const actualBeneficiaries = selectAll ? participants : beneficiaries;
    if (actualBeneficiaries.length === 0) {
      alert('수혜자를 선택해주세요.');
      return;
    }

    onSubmit({
      id: generateId(),
      payer,
      amount: Number(amount),
      category,
      memo,
      beneficiaries: actualBeneficiaries,
      createdAt: new Date().toISOString(),
    });

    setPayer('');
    setAmount('');
    setCategory('food');
    setMemo('');
    setBeneficiaries([]);
    setSelectAll(true);
  };

  const toggleBeneficiary = (name) => {
    setBeneficiaries((prev) =>
      prev.includes(name) ? prev.filter((b) => b !== name) : [...prev, name],
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="경비 추가">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Payer */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            지불자
          </label>
          <select
            value={payer}
            onChange={(e) => setPayer(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 appearance-none"
            required
          >
            <option value="">선택하세요</option>
            {participants.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            금액 (원)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="0"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 text-lg font-semibold"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            카테고리
          </label>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  category === cat.id
                    ? 'bg-indigo-500 text-white shadow-md scale-105'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Beneficiaries */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            수혜자
          </label>
          <div className="mb-3">
            <button
              type="button"
              onClick={() => {
                setSelectAll(!selectAll);
                if (!selectAll) setBeneficiaries([]);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectAll
                  ? 'bg-indigo-500 text-white shadow-md'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              전체 선택
            </button>
          </div>
          {!selectAll && (
            <div className="flex flex-wrap gap-2">
              {participants.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => toggleBeneficiary(p)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    beneficiaries.includes(p)
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Memo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            메모
          </label>
          <input
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="예: 점심 식사, 택시비 등"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          경비 추가
        </button>
      </form>
    </Modal>
  );
}
