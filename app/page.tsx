import { ChevronRight, Laptop, Mail, MapPin, Phone } from "lucide-react";
import type { ComponentProps, ComponentType, ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function Surface({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"rounded-2xl border border-border/60 bg-card/40 p-6 shadow-sm backdrop-blur",
				className,
			)}
			{...props}
		/>
	);
}

function InfoRow({
	icon: Icon,
	label,
	children,
}: {
	icon: ComponentType<ComponentProps<"svg">>;
	label: string;
	children: ReactNode;
}) {
	return (
		<div className="flex items-start gap-3">
			<div className="mt-0.5 rounded-lg border border-border/60 bg-background/40 p-2">
				<Icon className="size-4 text-foreground/80" />
			</div>
			<div className="min-w-0">
				<div className="text-xs text-muted-foreground">{label}</div>
				<div className="mt-1 min-w-0 text-sm">{children}</div>
			</div>
		</div>
	);
}

function AccentDot() {
	return (
		<span
			aria-hidden="true"
			className="inline-block size-1.5 rounded-full bg-sky-300 shadow-[0_0_0_4px_rgba(56,189,248,0.10)]"
		/>
	);
}

export default function Home() {
	return (
		<main className="relative min-h-screen bg-background text-foreground">
			<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_55%)]" />
				<div className="absolute inset-0 opacity-40 [mask-image:radial-gradient(circle_at_top,black,transparent_70%)]">
					<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.10)_1px,transparent_1px)] bg-[size:64px_64px]" />
				</div>
			</div>

			<section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-16 sm:py-20">
				<header className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<div className="rounded-xl border border-border/60 bg-card/40 p-2">
							<Laptop className="size-5" aria-hidden="true" />
						</div>
						<div className="leading-tight">
							<div className="text-sm font-semibold tracking-tight">
								Ramyo Labs
							</div>
							<div className="text-xs text-muted-foreground">
								L.L.C-FZ • Dubai, U.A.E.
							</div>
						</div>
					</div>

					<Badge variant="secondary" className="hidden sm:inline-flex gap-2">
						<AccentDot />
						Solana
					</Badge>
				</header>

				<div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
					<div className="lg:col-span-7">
						<h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
							Dubai-based blockchain engineering for US teams.
						</h1>
						<p className="mt-6 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
							Made by Austrians, operating in the UAE. We deliver blockchain
							consulting, smart contract development, and ecosystem integrations
							on Solana.
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
							<Button
								asChild
								size="lg"
								className="justify-between gap-3 ring-1 ring-sky-300/35 transition-shadow hover:shadow-[0_0_0_6px_rgba(56,189,248,0.10)]"
							>
								<a href="mailto:ramyoholdings@gmail.com">
									<span className="inline-flex items-center gap-2">
										<Mail className="size-4" aria-hidden="true" />
										Email us
									</span>
									<ChevronRight
										className="size-4 opacity-70"
										aria-hidden="true"
									/>
								</a>
							</Button>

							<Button asChild size="lg" variant="secondary">
								<a href="tel:+971552029551">
									<Phone className="size-4" aria-hidden="true" />
									Call us
								</a>
							</Button>
						</div>

						<div className="mt-10 grid gap-4 sm:grid-cols-3">
							<Surface className="p-5">
								<div className="text-sm font-semibold">Consulting</div>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Architecture, delivery planning, and technical advisory for
									high-stakes blockchain products.
								</p>
							</Surface>
							<Surface className="p-5">
								<div className="text-sm font-semibold">Smart contracts</div>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Production-grade programs built for security,
									maintainability, and performance.
								</p>
							</Surface>
							<Surface className="p-5">
								<div className="text-sm font-semibold">Ecosystems</div>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Solana integrations: wallets, indexing, and
									on-chain/off-chain glue.
								</p>
							</Surface>
						</div>
					</div>

					<aside className="lg:col-span-5">
						<Surface className="p-6">
							<div className="flex items-center justify-between gap-4">
								<div>
									<div className="text-sm font-semibold tracking-tight">
										Contact
									</div>
									<div className="mt-1 text-xs text-muted-foreground">
										Reach us directly — we respond fast.
									</div>
								</div>
								<Badge variant="outline" className="gap-2">
									<AccentDot />
									Dubai ↔ US
								</Badge>
							</div>

							<Separator className="my-5" />

							<div className="space-y-5">
								<InfoRow icon={Mail} label="Email">
									<a
										className="break-all font-medium text-foreground hover:underline"
										href="mailto:ramyoholdings@gmail.com"
									>
										ramyoholdings@gmail.com
									</a>
								</InfoRow>

								<InfoRow icon={Phone} label="Phone">
									<a
										className="font-medium text-foreground hover:underline"
										href="tel:+971552029551"
									>
										+971 55 202 9551
									</a>
								</InfoRow>

								<InfoRow icon={MapPin} label="Address">
									<address className="not-italic text-foreground/90">
										Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba,
										Dubai, U.A.E.
									</address>
								</InfoRow>
							</div>
						</Surface>
					</aside>
				</div>

				<footer className="mt-auto pt-12 text-xs text-muted-foreground">
					© {new Date().getFullYear()} Ramyo Labs L.L.C-FZ. Built in Dubai.
				</footer>
			</section>
		</main>
	);
}
