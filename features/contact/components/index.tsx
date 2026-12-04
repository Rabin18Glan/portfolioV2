import { PageWrapper } from "@/layouts";
import ContactContainer from "./ContactContainer";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

function Contacts() {
  return (
    <PageWrapper
      id="contact"
      title="Contact"
      paddingClassName="pt-28 pb-20 md:pt-32 md:pb-24"
    >
      <ContactContainer>
        <ContactInfo />
        <ContactForm />
      </ContactContainer>
    </PageWrapper>
  );
}

export default Contacts;
