export default function TestPaymentPanel({
  method,
  language,
  bank,
  onBankChange,
 
}) {
  const ar = language === "ar";

  return (
    <div className="test-payment-panel">
      <div className="test-payment-heading">
        <h3>
          {method === "knet"
            ? "KNET"
            : ar
              ? "الدفع بالبطاقة"
              : "Card payment"}
        </h3>

        <span className="test-payment-badge">
          {ar ? "محاكاة — بدون خصم" : "Simulation — no charge"}
        </span>
      </div>

      {method === "knet" ? (
        <>
          <label className="test-payment-field">
            <span>{ar ? "اختر البنك" : "Select bank"}</span>

            <select
              value={bank}
              onChange={(event) => onBankChange(event.target.value)}
              required
            >
              <option value="">
                {ar ? "اختر البنك" : "Select bank"}
              </option>
              <option value="sample-bank-a">NBk Bank</option>
              <option value="sample-bank-b">Palm Bank</option>
            </select>
          </label>

          {bank && (
            <div className="test-payment-preview">
              <span>
                {ar ? "الحساب المحدد" : "Selected account"}
              </span>
              <strong dir="ltr">•••• 0001</strong>
            </div>
          )}
        </>
      ) : (
        <div className="payment-card-preview" dir="ltr">
          <div className="payment-card-top">
            <span>FRESHCART</span>
            <span>DEBIT</span>
          </div>

          <div className="payment-card-chip" aria-hidden="true" />

          <strong className="payment-card-number">
            •••• •••• •••• 4242
          </strong>

          <div className="payment-card-bottom">
            <span>
              {ar ? "حامل البطاقة" : "CARDHOLDER"}
              <strong>
                {ar ? "عميل فريش كارت" : "FRESHCART CUSTOMER"}
              </strong>
            </span>

            <span className="payment-card-circles" aria-hidden="true">
              <i />
              <i />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}