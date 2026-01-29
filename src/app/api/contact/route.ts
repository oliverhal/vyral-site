import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    // Send to Slack webhook if configured
    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;

    if (slackWebhookUrl) {
      const slackMessage = {
        blocks: [
          {
            type: "header",
            text: {
              type: "plain_text",
              text: "🚀 New Lead from VYRAL Labs Website",
              emoji: true,
            },
          },
          {
            type: "section",
            fields: [
              {
                type: "mrkdwn",
                text: `*Name:*\n${body.name}`,
              },
              {
                type: "mrkdwn",
                text: `*Email:*\n${body.email}`,
              },
            ],
          },
          ...(body.company
            ? [
                {
                  type: "section",
                  fields: [
                    {
                      type: "mrkdwn",
                      text: `*Company/Website:*\n${body.company}`,
                    },
                  ],
                },
              ]
            : []),
          ...(body.message
            ? [
                {
                  type: "section",
                  text: {
                    type: "mrkdwn",
                    text: `*Message:*\n${body.message}`,
                  },
                },
              ]
            : []),
          {
            type: "divider",
          },
          {
            type: "context",
            elements: [
              {
                type: "mrkdwn",
                text: `Submitted at ${new Date().toISOString()} via vyral-labs.com`,
              },
            ],
          },
        ],
      };

      try {
        const slackResponse = await fetch(slackWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(slackMessage),
        });

        if (!slackResponse.ok) {
          console.error("Slack webhook failed:", await slackResponse.text());
        }
      } catch (slackError) {
        console.error("Failed to send Slack notification:", slackError);
        // Don't fail the request if Slack fails
      }
    } else {
      // Log to console if Slack isn't configured
      console.log("📧 New contact form submission:", body);
    }

    return NextResponse.json(
      { message: "Thanks! We'll be in touch soon." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
