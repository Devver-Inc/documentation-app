import { createFileRoute, Link } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import {
  CloudUpload,
  Lock,
  FolderGit2,
  Building2,
  GitFork,
  Settings,
  ArrowRight,
  Terminal,
  ExternalLink,
} from 'lucide-react';

export const Route = createFileRoute('/')({
  component: Home,
});

const features = [
  {
    icon: CloudUpload,
    title: 'One-command deploy',
    description:
      'Push your current commit to production with a single command. Devver validates your git state, runs pre-flight checks, and handles the rest.',
  },
  {
    icon: Lock,
    title: 'Encrypted secrets',
    description:
      'Store environment secrets securely. Import from a .env file or set them individually — they are injected at deploy time, never committed to git.',
  },
  {
    icon: FolderGit2,
    title: 'Project management',
    description:
      'Link repositories to projects, list your deployments, and switch context instantly without leaving the terminal.',
  },
  {
    icon: Building2,
    title: 'Multi-organisation',
    description:
      'Switch between organisations in one command. Your access token is refreshed automatically for the new context.',
  },
  {
    icon: GitFork,
    title: 'Repository management',
    description:
      'List, select, and create repositories linked to your project — all from an interactive terminal prompt.',
  },
  {
    icon: Settings,
    title: 'Zero-config setup',
    description:
      'Run `devver config init` and Devver auto-detects your framework to generate a ready-to-use .devver.yaml.',
  },
];

const commands = [
  { cmd: 'devver auth login', desc: 'Authenticate via browser' },
  { cmd: 'devver config init', desc: 'Generate .devver.yaml' },
  { cmd: 'devver project link <url> --name my-app', desc: 'Link a repo' },
  { cmd: 'devver deploy', desc: 'Deploy the current commit' },
];

function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      {/* Hero */}
      <section className="relative flex flex-col items-center text-center px-4 pt-24 pb-20 overflow-hidden">
        {/* Subtle gradient orb */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in srgb, var(--color-fd-primary) 15%, transparent), transparent)',
          }}
        />

        <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3 py-1 text-xs text-fd-muted-foreground mb-6">
          <span className="size-1.5 rounded-full bg-green-500" />
          Now in beta — CLI v0.0.2
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-fd-foreground max-w-3xl leading-tight mb-6">
          Deploy your app{' '}
          <span
            style={{ color: 'var(--color-fd-primary)' }}
          >
            from the terminal
          </span>
        </h1>

        <p className="text-lg text-fd-muted-foreground max-w-xl mb-10 leading-relaxed">
          Devver is a developer platform that wraps your entire workflow —
          authentication, project linking, secrets, and deployment — into a
          single CLI tool.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/docs/$"
            params={{ _splat: '' }}
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary text-fd-primary-foreground px-5 py-2.5 text-sm font-semibold shadow hover:opacity-90 transition-opacity"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
          <a
            href="https://github.com/Devver-Inc/cli"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card text-fd-foreground px-5 py-2.5 text-sm font-semibold hover:bg-fd-accent transition-colors"
          >
            <ExternalLink className="size-4" />
            GitHub
          </a>
        </div>
      </section>

      {/* Quick install */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-2xl rounded-xl border border-fd-border bg-fd-card overflow-hidden shadow-sm">
          <div className="flex items-center gap-2 border-b border-fd-border px-4 py-3 bg-fd-muted/40">
            <Terminal className="size-3.5 text-fd-muted-foreground" />
            <span className="text-xs text-fd-muted-foreground font-mono">terminal</span>
          </div>
          <div className="p-5 space-y-3 font-mono text-sm">
            {commands.map(({ cmd, desc }) => (
              <div key={cmd} className="flex items-start gap-3">
                <span className="text-fd-primary select-none mt-0.5">$</span>
                <div className="flex-1 min-w-0">
                  <span className="text-fd-foreground">{cmd}</span>
                  <span className="text-fd-muted-foreground ml-3 text-xs">
                    # {desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-fd-foreground text-center mb-3">
            Everything you need, nothing you don't
          </h2>
          <p className="text-fd-muted-foreground text-center mb-12 max-w-lg mx-auto">
            A focused set of commands that cover the full deployment lifecycle.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-fd-border bg-fd-card p-5 hover:border-fd-primary/50 transition-colors"
              >
                <div className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-fd-primary/10">
                  <Icon className="size-4.5 text-fd-primary" />
                </div>
                <h3 className="font-semibold text-fd-foreground mb-1.5">{title}</h3>
                <p className="text-sm text-fd-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-2xl rounded-2xl border border-fd-border bg-fd-card p-10 text-center">
          <h2 className="text-2xl font-bold text-fd-foreground mb-3">
            Ready to ship?
          </h2>
          <p className="text-fd-muted-foreground mb-6">
            Read the docs and go from zero to your first deployment in under 5 minutes.
          </p>
          <Link
            to="/docs/$"
            params={{ _splat: 'quickstart' }}
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary text-fd-primary-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Quick start guide
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </HomeLayout>
  );
}
