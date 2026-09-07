import {
  IconAlertTriangle,
  IconCheck,
  IconChevronRight,
  IconCircleCheck,
  IconCopy,
  IconDownload,
  IconExternalLink,
  IconInfoCircle,
  IconLeaf,
  IconPlus,
  IconSearch,
  IconSettings,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridRow,
  DataGridTable,
} from "@/components/ui/data-grid";
import { ThemeToggle } from "@/components/theme-toggle";

const iconSamples = [
  { name: "IconSearch", Icon: IconSearch },
  { name: "IconSettings", Icon: IconSettings },
  { name: "IconPlus", Icon: IconPlus },
  { name: "IconCheck", Icon: IconCheck },
  { name: "IconX", Icon: IconX },
  { name: "IconCopy", Icon: IconCopy },
  { name: "IconDownload", Icon: IconDownload },
  { name: "IconTrash", Icon: IconTrash },
  { name: "IconExternalLink", Icon: IconExternalLink },
  { name: "IconChevronRight", Icon: IconChevronRight },
  { name: "IconInfoCircle", Icon: IconInfoCircle },
  { name: "IconAlertTriangle", Icon: IconAlertTriangle },
] as const;

const buttonVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

const buttonSizes = ["sm", "default", "lg"] as const;

const badgeVariants = [
  "default",
  "secondary",
  "outline",
  "muted",
  "positive",
  "warning",
  "danger",
  "info",
] as const;

const deployments = [
  {
    name: "olive-branch-web",
    env: "Production",
    status: "Ready" as const,
    variant: "positive" as const,
    updated: "2m ago",
  },
  {
    name: "olive-branch-api",
    env: "Staging",
    status: "Building" as const,
    variant: "warning" as const,
    updated: "8m ago",
  },
  {
    name: "docs-site",
    env: "Preview",
    status: "Queued" as const,
    variant: "info" as const,
    updated: "14m ago",
  },
  {
    name: "billing-worker",
    env: "Production",
    status: "Failed" as const,
    variant: "danger" as const,
    updated: "1h ago",
  },
  {
    name: "design-tokens",
    env: "Preview",
    status: "Idle" as const,
    variant: "muted" as const,
    updated: "3h ago",
  },
];

const inputStates = [
  { state: "default" as const, label: "Default", placeholder: "Enter your name" },
  { state: "error" as const, label: "Error", placeholder: "Invalid email", hint: "Please enter a valid email." },
  { state: "success" as const, label: "Success", placeholder: "ethan@olivebranch.dev", hint: "Looks good." },
];

const colorSteps = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
] as const;

const colorScales = [
  {
    name: "neutral",
    role: "Surfaces, text, borders",
    steps: [
      "bg-neutral-50",
      "bg-neutral-100",
      "bg-neutral-200",
      "bg-neutral-300",
      "bg-neutral-400",
      "bg-neutral-500",
      "bg-neutral-600",
      "bg-neutral-700",
      "bg-neutral-800",
      "bg-neutral-900",
      "bg-neutral-950",
    ],
  },
  {
    name: "primary",
    role: "Actions, focus, links",
    steps: [
      "bg-primary-50",
      "bg-primary-100",
      "bg-primary-200",
      "bg-primary-300",
      "bg-primary-400",
      "bg-primary-500",
      "bg-primary-600",
      "bg-primary-700",
      "bg-primary-800",
      "bg-primary-900",
      "bg-primary-950",
    ],
  },
  {
    name: "positive",
    role: "Success, confirmation",
    steps: [
      "bg-positive-50",
      "bg-positive-100",
      "bg-positive-200",
      "bg-positive-300",
      "bg-positive-400",
      "bg-positive-500",
      "bg-positive-600",
      "bg-positive-700",
      "bg-positive-800",
      "bg-positive-900",
      "bg-positive-950",
    ],
  },
  {
    name: "warning",
    role: "Caution, pending",
    steps: [
      "bg-warning-50",
      "bg-warning-100",
      "bg-warning-200",
      "bg-warning-300",
      "bg-warning-400",
      "bg-warning-500",
      "bg-warning-600",
      "bg-warning-700",
      "bg-warning-800",
      "bg-warning-900",
      "bg-warning-950",
    ],
  },
  {
    name: "danger",
    role: "Error, destructive",
    steps: [
      "bg-danger-50",
      "bg-danger-100",
      "bg-danger-200",
      "bg-danger-300",
      "bg-danger-400",
      "bg-danger-500",
      "bg-danger-600",
      "bg-danger-700",
      "bg-danger-800",
      "bg-danger-900",
      "bg-danger-950",
    ],
  },
  {
    name: "info",
    role: "Tips, links, metadata",
    steps: [
      "bg-info-50",
      "bg-info-100",
      "bg-info-200",
      "bg-info-300",
      "bg-info-400",
      "bg-info-500",
      "bg-info-600",
      "bg-info-700",
      "bg-info-800",
      "bg-info-900",
      "bg-info-950",
    ],
  },
] as const;

const semanticSwatches = [
  { name: "background", swatch: "bg-background border" },
  { name: "foreground", swatch: "bg-foreground" },
  { name: "primary", swatch: "bg-primary" },
  { name: "secondary", swatch: "bg-secondary border" },
  { name: "muted", swatch: "bg-muted border" },
  { name: "accent", swatch: "bg-accent border" },
  { name: "border", swatch: "bg-border" },
  { name: "positive", swatch: "bg-positive" },
  { name: "warning", swatch: "bg-warning" },
  { name: "danger", swatch: "bg-danger" },
  { name: "info", swatch: "bg-info" },
  { name: "card", swatch: "bg-card border" },
  { name: "ring", swatch: "bg-ring" },
] as const;

const typeScale = [
  {
    name: "display-lg",
    className: "type-display-lg",
    size: "36",
    role: "Rare hero moments",
    sample: "Olive Branch",
  },
  {
    name: "display",
    className: "type-display",
    size: "28",
    role: "Product name, page hero",
    sample: "Olive Branch",
  },
  {
    name: "title",
    className: "type-title",
    size: "22",
    role: "Page titles",
    sample: "Workspace settings",
  },
  {
    name: "heading",
    className: "type-heading",
    size: "18",
    role: "Section headings",
    sample: "Deployments",
  },
  {
    name: "body-lg",
    className: "type-body-lg",
    size: "16",
    role: "Lead copy, card titles",
    sample: "Ship creative tools with a quiet, dense system.",
  },
  {
    name: "body",
    className: "type-body",
    size: "14",
    role: "Default UI copy, buttons",
    sample: "Configure tokens, components, and themes in one place.",
  },
  {
    name: "ui",
    className: "type-ui",
    size: "13",
    role: "Dense chrome — trees, inspectors, sidebars",
    sample: "Layers · Frame 24 · Auto layout",
  },
  {
    name: "label",
    className: "type-label",
    size: "14",
    role: "Form labels, compact controls",
    sample: "Email address",
  },
  {
    name: "caption",
    className: "type-caption",
    size: "12",
    role: "Timestamps, hints, version",
    sample: "Updated 2 minutes ago",
  },
  {
    name: "code",
    className: "type-code",
    size: "12",
    role: "Tokens, IDs, inline code",
    sample: "--font-size-body",
  },
] as const;

export default function KitchenSink() {
  return (
    <div className="min-h-full">
      {/* Soft atmospheric wash — not flat white */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-background"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, color-mix(in oklab, var(--primary) 12%, transparent), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, color-mix(in oklab, var(--accent) 40%, transparent), transparent)",
        }}
      />

      <header className="sticky top-0 z-20 border-b border-border/80 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground"
              aria-hidden
            >
              <IconLeaf size={14} stroke={1.5} />
            </span>
            <div className="leading-none">
              <p className="type-label font-semibold tracking-body">Olive Branch</p>
              <p className="mt-0.5 type-caption text-muted-foreground">Design System</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden type-caption text-muted-foreground sm:inline">
              v0.1.0
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <section className="mb-14 max-w-2xl">
          <p className="mb-3 type-label text-muted-foreground">Kitchen Sink</p>
          <h1 className="type-display sm:type-display-lg">Olive Branch</h1>
          <p className="mt-3 type-body-lg text-muted-foreground">
            Cool neutrals, slate primary, crisp status colors — preview every
            base component, variant, and state in one place.
          </p>
        </section>

        <div className="flex flex-col gap-10">
          {/* Type scale */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Type scale</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Dense product ramp for platforms, creative tools, and developer
                tools. Prefer <code className="type-code">type-*</code> styles over
                raw sizes.
              </p>
            </div>
            <Card>
              <CardContent className="pt-5">
                <div className="divide-y divide-border">
                  {typeScale.map(({ name, className, size, role, sample }) => (
                    <div
                      key={name}
                      className="flex items-baseline justify-between gap-6 py-4 first:pt-0 last:pb-0"
                    >
                      <p className={`${className} min-w-0 flex-1 text-foreground`}>
                        {sample}
                      </p>
                      <div className="shrink-0 text-right">
                        <div className="flex items-baseline justify-end gap-2">
                          <span className="type-code text-foreground">{name}</span>
                          <span className="type-caption tabular-nums text-muted-foreground">
                            {size}
                          </span>
                        </div>
                        <p className="mt-0.5 type-caption text-muted-foreground">{role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Button */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Button</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Six variants and three sizes. Focus rings use the primary token.
              </p>
            </div>
            <Card>
              <CardContent className="space-y-8 pt-5">
                <div>
                  <p className="mb-3 type-label text-muted-foreground">Variants</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {buttonVariants.map((variant) => (
                      <Button key={variant} variant={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">Sizes</p>
                  <div className="flex flex-wrap items-end gap-2.5">
                    {buttonSizes.map((size) => (
                      <Button key={size} size={size}>
                        {size === "sm"
                          ? "Small"
                          : size === "lg"
                            ? "Large"
                            : "Medium"}
                      </Button>
                    ))}
                    <Button size="icon" aria-label="Icon button">
                      <IconPlus size={16} stroke={1.5} />
                    </Button>
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    With icon
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button>
                      <IconDownload size={16} stroke={1.5} />
                      Download
                    </Button>
                    <Button variant="secondary">
                      <IconSettings size={16} stroke={1.5} />
                      Settings
                    </Button>
                    <Button variant="outline">
                      Continue
                      <IconChevronRight size={16} stroke={1.5} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <IconCopy size={16} stroke={1.5} />
                      Copy
                    </Button>
                    <Button variant="destructive" size="sm">
                      <IconTrash size={16} stroke={1.5} />
                      Delete
                    </Button>
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">Disabled</p>
                  <div className="flex flex-wrap gap-2.5">
                    <Button disabled>Default</Button>
                    <Button variant="outline" disabled>
                      Outline
                    </Button>
                    <Button variant="secondary" disabled>
                      Secondary
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Input */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Input</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Default, error, and success states — plus size scale and disabled.
              </p>
            </div>
            <Card>
              <CardContent className="space-y-8 pt-5">
                <div>
                  <p className="mb-3 type-label text-muted-foreground">States</p>
                  <div className="grid gap-5 sm:grid-cols-3">
                    {inputStates.map(({ state, label, placeholder, hint }) => (
                      <label key={state} className="flex flex-col gap-1.5">
                        <span className="type-label text-foreground">{label}</span>
                        <Input
                          state={state}
                          placeholder={placeholder}
                          defaultValue={state === "success" ? placeholder : undefined}
                        />
                        {hint && (
                          <span
                            className={
                              state === "error"
                                ? "type-caption text-destructive"
                                : state === "success"
                                  ? "type-caption text-success"
                                  : "type-caption text-muted-foreground"
                            }
                          >
                            {hint}
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">Sizes</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Input inputSize="sm" placeholder="Small" />
                    <Input inputSize="default" placeholder="Default" />
                    <Input inputSize="lg" placeholder="Large" />
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">Disabled</p>
                  <Input disabled placeholder="Disabled input" className="max-w-sm" />
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Card */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Card</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Composable surface with header, content, and footer slots.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle>Quiet surface</CardTitle>
                  <CardDescription>
                    Subtle border, no shadow — content sits on card tokens.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="type-body text-muted-foreground">
                    Use cards for interactive groupings, forms, and settings —
                    not decorative boxes.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Save</Button>
                  <Button size="sm" variant="ghost">
                    Cancel
                  </Button>
                </CardFooter>
              </Card>

              <Card className="bg-background">
                <CardHeader>
                  <CardTitle>With form</CardTitle>
                  <CardDescription>Input + actions nested inside a card.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="type-label">Email</span>
                    <Input type="email" placeholder="you@studio.com" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="type-label">Workspace</span>
                    <Input placeholder="Olive Branch" />
                  </label>
                </CardContent>
                <CardFooter>
                  <Button size="sm" className="w-full sm:w-auto">
                    Continue
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* Badge */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Badge</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Compact status and meta labels. Soft status fills use semantic
                tints; solid variants for high emphasis.
              </p>
            </div>
            <Card>
              <CardContent className="space-y-8 pt-5">
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    Variants
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {badgeVariants.map((variant) => (
                      <Badge key={variant} variant={variant}>
                        {variant.charAt(0).toUpperCase() + variant.slice(1)}
                      </Badge>
                    ))}
                    <Badge variant="destructive">Destructive</Badge>
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    Sizes
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge size="sm" variant="positive">
                      Small
                    </Badge>
                    <Badge size="default" variant="positive">
                      Medium
                    </Badge>
                    <Badge size="sm" variant="outline">
                      Small outline
                    </Badge>
                    <Badge size="default" variant="outline">
                      Medium outline
                    </Badge>
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    With icon
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="positive">
                      <IconCircleCheck size={12} stroke={1.5} />
                      Live
                    </Badge>
                    <Badge variant="warning">
                      <IconAlertTriangle size={12} stroke={1.5} />
                      Pending
                    </Badge>
                    <Badge variant="danger">
                      <IconX size={12} stroke={1.5} />
                      Error
                    </Badge>
                    <Badge variant="info">
                      <IconInfoCircle size={12} stroke={1.5} />
                      Info
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Icons */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Icons</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Tabler Icons via{" "}
                <span className="type-code">@tabler/icons-react</span>. Prefer{" "}
                <span className="type-code">size=&#123;16&#125;</span> and{" "}
                <span className="type-code">stroke=&#123;1.5&#125;</span> for dense UI;
                inherit color with{" "}
                <span className="type-code">currentColor</span>.
              </p>
            </div>
            <Card>
              <CardContent className="space-y-8 pt-5">
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    Common set
                  </p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                    {iconSamples.map(({ name, Icon }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center gap-2 rounded-md border border-border/60 px-2 py-3 text-foreground"
                      >
                        <Icon size={16} stroke={1.5} />
                        <span className="type-caption text-center text-muted-foreground">
                          {name.replace(/^Icon/, "")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    Sizes
                  </p>
                  <div className="flex flex-wrap items-end gap-6 text-foreground">
                    {[12, 14, 16, 20, 24].map((size) => (
                      <div key={size} className="flex flex-col items-center gap-2">
                        <IconSearch size={size} stroke={1.5} />
                        <span className="type-caption text-muted-foreground">
                          {size}px
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 type-label text-muted-foreground">
                    Stroke
                  </p>
                  <div className="flex flex-wrap items-end gap-6 text-foreground">
                    {[1, 1.5, 2].map((stroke) => (
                      <div
                        key={stroke}
                        className="flex flex-col items-center gap-2"
                      >
                        <IconSettings size={20} stroke={stroke} />
                        <span className="type-caption text-muted-foreground">
                          {stroke}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Data grid */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Data grid</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Dense tabular layout for lists and ops views. Pair cells with
                badges for status.
              </p>
            </div>
            <Card>
              <CardContent className="pt-5">
                <DataGrid>
                  <DataGridTable>
                    <DataGridHeader>
                      <DataGridRow className="hover:bg-transparent">
                        <DataGridHead>Deployment</DataGridHead>
                        <DataGridHead>Environment</DataGridHead>
                        <DataGridHead>Status</DataGridHead>
                        <DataGridHead className="text-right">Updated</DataGridHead>
                      </DataGridRow>
                    </DataGridHeader>
                    <DataGridBody>
                      {deployments.map((row) => (
                        <DataGridRow key={row.name}>
                          <DataGridCell className="font-medium">
                            {row.name}
                          </DataGridCell>
                          <DataGridCell>
                            <Badge size="sm" variant="outline">
                              {row.env}
                            </Badge>
                          </DataGridCell>
                          <DataGridCell>
                            <Badge size="sm" variant={row.variant}>
                              {row.status}
                            </Badge>
                          </DataGridCell>
                          <DataGridCell className="text-right type-caption text-muted-foreground">
                            {row.updated}
                          </DataGridCell>
                        </DataGridRow>
                      ))}
                    </DataGridBody>
                  </DataGridTable>
                </DataGrid>
              </CardContent>
            </Card>
          </section>

          {/* Color system */}
          <section className="flex flex-col gap-4">
            <div>
              <h2>Color scales</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Eleven-step primitives (50–950). Prefer semantic roles in product
                UI; reach for scale steps when you need tints, borders, or charts.
              </p>
            </div>
            <Card>
              <CardContent className="flex flex-col gap-6 pt-5">
                {colorScales.map(({ name, role, steps }) => (
                  <div key={name} className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="type-label">{name}</span>
                      <span className="type-caption text-muted-foreground">
                        {role}
                      </span>
                    </div>
                    <div className="grid grid-cols-11 gap-1">
                      {steps.map((swatch, i) => (
                        <div key={swatch} className="flex flex-col gap-1">
                          <div
                            className={`h-10 rounded-sm ${swatch} ${
                              i <= 1 ? "border border-border" : ""
                            }`}
                          />
                          <span className="type-caption text-center text-muted-foreground">
                            {colorSteps[i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>

          <section className="flex flex-col gap-4">
            <div>
              <h2>Semantic roles</h2>
              <p className="mt-1.5 type-body text-muted-foreground">
                Theme-aware aliases — switch light/dark to see remapping.{" "}
                <span className="type-code">destructive</span> /{" "}
                <span className="type-code">success</span> alias{" "}
                <span className="type-code">danger</span> /{" "}
                <span className="type-code">positive</span>.
              </p>
            </div>
            <Card>
              <CardContent className="pt-5">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {semanticSwatches.map(({ name, swatch }) => (
                    <div key={name} className="flex flex-col gap-2">
                      <div className={`h-12 rounded-md ${swatch}`} />
                      <span className="type-code text-muted-foreground">{name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        <footer className="mt-16 border-t border-border pt-8 text-center type-caption text-muted-foreground">
          Olive Branch · Color · Type · Button · Input · Card · Badge · Icons ·
          Data grid
        </footer>
      </main>
    </div>
  );
}
