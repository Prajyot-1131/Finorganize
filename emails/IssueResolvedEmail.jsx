import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Tailwind,
  Hr,
} from "@react-email/components";
import * as React from "react";

export default function IssueResolvedEmail({ userName, messageSnippet }) {
  return (
    <Html>
      <Head />
      <Preview>Your support request has been resolved</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[465px]">
            <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
              <strong>Finorgenize</strong> Support
            </Heading>
            <Text className="text-black text-[14px] leading-[24px]">
              Hello {userName},
            </Text>
            <Text className="text-black text-[14px] leading-[24px]">
              Good news! Your support request has been marked as <strong>Resolved</strong> by our admin team.
            </Text>

            <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />
            
            <Text className="text-[#666666] text-[12px] leading-[24px]">
              <strong>Your Message:</strong> "{messageSnippet}..."
            </Text>
            
            <Text className="text-black text-[14px] leading-[24px] mt-4">
              If you have any further questions or if the issue persists, please don't hesitate to contact us again.
            </Text>

            <Text className="text-[#666666] text-[12px] leading-[24px] mt-8">
              Best regards,<br />The Finorgenize Team
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}