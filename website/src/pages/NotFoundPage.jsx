import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { PageMeta } from '../components/seo/PageMeta';
import { Section, Heading, Text, SpecLabel, Button } from '../components/ui';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <Layout>
      <PageMeta
        title="Page Not Found"
        description="The requested Snatcho Labs page could not be found."
        path="/404"
        noindex
      />

      <Section surface="obsidian" spacing="spacious">
        <div className="notfound-box">
          <SpecLabel tone="accent">HTTP 404 // ROUTE NOT FOUND</SpecLabel>
          <Heading level={1} size="display">
            This page does not exist.
          </Heading>
          <Text variant="lead">
            The URL you requested may have moved or been mistyped. Use one of the primary routes
            below to continue.
          </Text>
          <div className="notfound-actions">
            <Button
              as={Link}
              to="/"
              variant="emerald"
              size="lg"
              rightIcon={<ArrowRight size={16} />}
            >
              Return Home
            </Button>
            <Button as={Link} to="/services" variant="outline" size="lg">
              View Services
            </Button>
            <Button as={Link} to="/contact" variant="outline" size="lg">
              Contact Snatcho Labs
            </Button>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
