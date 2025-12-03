interface AssemblyGuideProps {
  formData?: {
    hasFeeWaiver?: boolean;
    aNumber?: string;
  };
}

export default function AssemblyGuide({ formData = {} }: AssemblyGuideProps) {
  const { hasFeeWaiver = false, aNumber = '' } = formData;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-900">
      <h3 className="text-xl font-bold text-blue-900 mb-4">📦 How to Mail Your Application</h3>

      <ul className="space-y-3">
        {/* Dynamic Step: Only show Fee check if they didn't generate a Fee Waiver */}
        {!hasFeeWaiver ? (
          <li className="flex items-start gap-3">
            <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">
              Write a check for <strong className="text-blue-900">$410</strong> to{' '}
              <strong className="text-blue-900">&quot;U.S. Department of Homeland Security&quot;</strong>.
            </span>
          </li>
        ) : (
          <li className="flex items-start gap-3">
            <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">
              Include your signed <strong className="text-blue-900">Form I-912 (Fee Waiver)</strong> on top.
            </span>
          </li>
        )}

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            <strong className="text-blue-900">SIGN</strong> the form at the bottom of Page 4 in{' '}
            <strong className="text-blue-900">Black Ink</strong>.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include <strong className="text-blue-900">2 passport-style photos</strong>
            {aNumber && (
              <>
                {' '}
                (write your A-Number <strong className="text-blue-900">{aNumber}</strong> on the back)
              </>
            )}
            .
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include a <strong className="text-blue-900">copy of your current ID</strong> (Green Card, Passport, or
            Driver&apos;s License).
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include <strong className="text-blue-900">proof of your immigration status</strong> (if applicable).
          </span>
        </li>
      </ul>

      <div className="mt-6 bg-gray-100 p-4 rounded text-center font-mono text-sm border border-gray-300">
        <p className="text-gray-500 mb-1 text-xs uppercase tracking-wide">Mail to this address:</p>
        <p className="font-bold text-gray-900">USCIS Attn: I-765</p>
        <p className="text-gray-700">P.O. Box 21281</p>
        <p className="text-gray-700">Phoenix, AZ 85036</p>
        <p className="text-xs text-gray-500 mt-2">Use USPS Priority Mail or Certified Mail for tracking</p>
      </div>

      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900">
        <strong>⚠️ Important:</strong> Make a copy of everything before mailing. Keep the tracking number from USPS.
      </div>
    </div>
  );
}

  formData?: {
    hasFeeWaiver?: boolean;
    aNumber?: string;
  };
}

export default function AssemblyGuide({ formData = {} }: AssemblyGuideProps) {
  const { hasFeeWaiver = false, aNumber = '' } = formData;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-900">
      <h3 className="text-xl font-bold text-blue-900 mb-4">📦 How to Mail Your Application</h3>

      <ul className="space-y-3">
        {/* Dynamic Step: Only show Fee check if they didn't generate a Fee Waiver */}
        {!hasFeeWaiver ? (
          <li className="flex items-start gap-3">
            <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">
              Write a check for <strong className="text-blue-900">$410</strong> to{' '}
              <strong className="text-blue-900">&quot;U.S. Department of Homeland Security&quot;</strong>.
            </span>
          </li>
        ) : (
          <li className="flex items-start gap-3">
            <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">
              Include your signed <strong className="text-blue-900">Form I-912 (Fee Waiver)</strong> on top.
            </span>
          </li>
        )}

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            <strong className="text-blue-900">SIGN</strong> the form at the bottom of Page 4 in{' '}
            <strong className="text-blue-900">Black Ink</strong>.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include <strong className="text-blue-900">2 passport-style photos</strong>
            {aNumber && (
              <>
                {' '}
                (write your A-Number <strong className="text-blue-900">{aNumber}</strong> on the back)
              </>
            )}
            .
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include a <strong className="text-blue-900">copy of your current ID</strong> (Green Card, Passport, or
            Driver&apos;s License).
          </span>
        </li>

        <li className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">
            Include <strong className="text-blue-900">proof of your immigration status</strong> (if applicable).
          </span>
        </li>
      </ul>

      <div className="mt-6 bg-gray-100 p-4 rounded text-center font-mono text-sm border border-gray-300">
        <p className="text-gray-500 mb-1 text-xs uppercase tracking-wide">Mail to this address:</p>
        <p className="font-bold text-gray-900">USCIS Attn: I-765</p>
        <p className="text-gray-700">P.O. Box 21281</p>
        <p className="text-gray-700">Phoenix, AZ 85036</p>
        <p className="text-xs text-gray-500 mt-2">Use USPS Priority Mail or Certified Mail for tracking</p>
      </div>

      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900">
        <strong>⚠️ Important:</strong> Make a copy of everything before mailing. Keep the tracking number from USPS.
      </div>
    </div>
  );
}


