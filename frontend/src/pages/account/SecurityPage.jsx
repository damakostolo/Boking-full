import { SecurityRow } from "../../components/account/SecurityRow";
import { securityItems } from "../../utils/accountData";

export function SecurityPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-700">Security</h1>

      <div className="mt-6 card-surface p-5 sm:p-6">
        {securityItems.map((item) => (
          <SecurityRow
            key={item.key}
            value={item.value}
            hint={item.hint}
            action={item.action}
            onAction={() => {}}
          />
        ))}
      </div>

      <div className="mt-6 max-w-[640px] space-y-6 text-sm leading-7 text-ink-500">
        <p>
          When booking hotel rooms online, it is essential to pay attention to the
          privacy policy of the website. The privacy policy outlines how your personal
          information is collected, used, and protected by the booking platform. By
          reading the privacy policy, you can ensure that your data is handled
          responsibly and in line with your expectations.
        </p>
        <p>
          The privacy policy provides valuable insights into what information is being
          collected during the booking process. It may include details such as your
          name, contact information, payment details, and preferences. Understanding how
          this information is utilized by the website is crucial in maintaining your
          privacy and security.
        </p>
        <p>
          Additionally, the privacy policy often specifies how your data is shared with
          third parties, if at all. It informs you about any partnerships or service
          providers involved in the booking process and how they handle your
          information. This transparency allows you to make informed decisions about
          sharing your personal data. By familiarizing yourself with the privacy policy,
          you can gain peace of mind knowing that your personal information is being
          handled responsibly. It helps you stay informed about your rights and empowers
          you to make informed choices when booking hotel rooms online. Remember, your
          privacy matters, and taking a few moments to read the privacy policy can go a
          long way in ensuring a safe and secure booking experience.
        </p>
      </div>

      <button
        type="button"
        className="mt-6 text-sm font-medium text-brand-700 transition hover:text-brand-800"
      >
        See privacy policy
      </button>
    </div>
  );
}
