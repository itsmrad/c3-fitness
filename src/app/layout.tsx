import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "C3 Fitness",
	description: "Challenge. Consistency. Create.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning>
			<body
				className={`${inter.className} antialiased min-h-screen relative`}>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange>
					<div className="flex flex-col min-h-screen">
						<SiteHeader />
						<div className="flex-1">{children}</div>
						<SiteFooter />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
