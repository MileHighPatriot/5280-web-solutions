import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/data/site";
import { lightTop, pageMeta } from "@/lib/meta";

export const viewport = lightTop;

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share through this website.`,
  path: "/privacy/",
});

const updated = "September 30, 2026";

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy policy"
      updated={updated}
      intro={
        <>
          {site.name} (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This policy explains what information
          this website collects and how it&rsquo;s used.
        </>
      }
      sections={[
        {
          title: "Information you give us",
          body: (
            <p>
              When you fill out a form on this site, you share details like your name, business name, email, phone
              number, website address, and your message. We use this only to reply to you and to provide the services
              you ask about. Form submissions are delivered to our inbox through Web3Forms, a form-delivery service.
            </p>
          ),
        },
        {
          title: "Information collected automatically",
          body: (
            <>
              <p>
                This site uses Google Analytics to count visits and see which pages are useful. Google Analytics sets
                cookies and collects details like the pages you view, how you found the site, your general location, and
                your device and browser. We don&rsquo;t use it for advertising. You can block it with your
                browser&rsquo;s privacy settings or Google&rsquo;s{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" className="link">
                  opt-out add-on
                </a>
                .
              </p>
              {site.clarityProjectId ? (
                <p>
                  We also use Microsoft Clarity to see how visitors use the site, through heatmaps and recordings of
                  clicks, scrolling, and mouse movement. This helps us fix confusing or broken pages. Clarity uses
                  cookies and hides what you type into forms. Microsoft handles this data under its{" "}
                  <a href="https://www.microsoft.com/privacy/privacystatement" className="link">
                    privacy statement
                  </a>
                  .
                </p>
              ) : null}
            </>
          ),
        },
        {
          title: "What we don’t do",
          body: (
            <p>
              We don&rsquo;t sell, rent, or trade your personal information, and we don&rsquo;t add you to marketing
              lists without your permission.
            </p>
          ),
        },
        {
          title: "Your choices",
          body: (
            <p>
              You can ask us to see, correct, or delete the information you&rsquo;ve shared by emailing{" "}
              <a href={site.emailHref} className="link">
                {site.email}
              </a>
              .
            </p>
          ),
        },
        {
          title: "Changes",
          body: <p>If this policy changes, the updated version will be posted on this page with a new date.</p>,
        },
      ]}
    />
  );
}
