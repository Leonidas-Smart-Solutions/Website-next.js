'use client'

import ContentCards from '../Components/ContentCards'
import InfoPageLayout from '../Components/InfoPageLayout'

function DataPolicy() {
  return (
    <InfoPageLayout
      eyebrow="Privacy policy"
      title="Your information should be handled with care."
      description="This is a draft design page, not a final legal policy. Confirm actual data practices and applicable requirements before publishing."
    >
      <div className="mb-8 border border-[#C99A36]/40 bg-[#FBF7EC] p-5 text-sm leading-6 text-[#4C473F]">
        Draft only: replace this page with an approved policy describing the
        actual information collected, purpose, retention, access, contact route,
        and applicable rights.
      </div>
      <ContentCards
        items={[
          { title: 'Information collected', text: 'Document the information requested through contact forms or other active communication channels.' },
          { title: 'Purpose and access', text: 'Explain why information is used, who may access it, and how enquiries are routed.' },
          { title: 'Retention and rights', text: 'State applicable retention periods, how information can be updated or removed, and the relevant contact route.' },
          { title: 'Tools and updates', text: 'Disclose analytics, cookies, or third-party tools only when they are actually in use and after reviewing applicable requirements.' },
        ]}
      />
    </InfoPageLayout>
  )
}

export default DataPolicy
