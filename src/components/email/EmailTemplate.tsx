import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

export const EmailTemplate = ({ name, email, message }: { name: string; email: string; message: string }) => (
  <Html>
    <Head />
    <Preview>New message from {name}</Preview>
    <Tailwind>
      <Body className="bg-zinc-100 font-sans py-10 px-4">
        <Container className="bg-white border border-zinc-200 rounded-xl p-8 max-w-lg mx-auto">
          <Heading className="text-xl font-bold text-zinc-900 m-0">
            New Portfolio Message
          </Heading>
          <Text className="text-sm text-zinc-500 mt-1 mb-6">
            From: <strong className="text-zinc-900 font-medium">{name}</strong> (
            <Link href={`mailto:${email}`} className="text-zinc-900 underline">
              {email}
            </Link>
            )
          </Text>

          <Section className="bg-zinc-50 border-l-2 border-zinc-900 rounded-r-lg p-4 mb-6">
            <Text className="text-sm text-zinc-800 leading-relaxed whitespace-pre-wrap m-0">
              {message}
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default EmailTemplate;