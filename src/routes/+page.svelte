<script lang="ts">
	import Header from '$lib/Header.svelte';
	import HeroSection from '$lib/sections/HeroSection.svelte';
	import IntroSection from '$lib/sections/IntroSection.svelte';
	import ProjectsSection from '$lib/sections/ProjectsSection.svelte';
	import ApproachSection from '$lib/sections/ApproachSection.svelte';
	import CapabilitiesSection from '$lib/sections/CapabilitiesSection.svelte';
	import AboutSection from '$lib/sections/AboutSection.svelte';
	import ContactSection from '$lib/sections/ContactSection.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import Footer from '$lib/Footer.svelte';
	import { profile } from '$lib/data/profile';
	import { getVisibleProjects } from '$lib/data/projects';

	const visibleProjects = getVisibleProjects();

	const personSchema = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		alternateName: profile.handle,
		jobTitle: profile.roleTitle,
		description: profile.heroLead,
		url: profile.siteUrl,
		email: `mailto:${profile.contact.email}`,
		sameAs: [profile.contact.linkedin.url, profile.contact.github.url],
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: profile.about.education.institution
		}
	};

	const websiteSchema = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: `${profile.name} — ${profile.roleTitle}`,
		url: profile.siteUrl,
		author: {
			'@type': 'Person',
			name: profile.name
		}
	};

	const projectListSchema = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		itemListElement: visibleProjects
			.filter((project) => project.hasCaseStudy !== false)
			.map((project, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				url: `${profile.siteUrl}/projects/${project.slug}`,
				name: project.title
			}))
	};
</script>

<svelte:head>
	<title>{profile.name} | {profile.roleTitle}</title>
	<meta
		name="description"
		content="Portfolio of Richmond Glenn Viloria, an AI-native product engineer building end-to-end web, mobile, and backend systems with deliberate engineering judgment."
	/>
	<meta name="robots" content="index,follow" />
	<meta property="og:title" content={`${profile.name} | ${profile.roleTitle}`} />
	<meta
		property="og:description"
		content="AI-native product engineer focused on product ownership, systems architecture, and deliberate AI workflows."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:url" content={profile.siteUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={`${profile.name} | ${profile.roleTitle}`} />
	<meta
		name="twitter:description"
		content="AI-native product engineer focused on product ownership, systems architecture, and deliberate AI workflows."
	/>
	<link rel="canonical" href={profile.siteUrl} />
	<!-- eslint-disable svelte/no-at-html-tags -- Static developer-authored JSON-LD structured data -->
	{@html `<script type="application/ld+json">${JSON.stringify(personSchema)}</` + `script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(websiteSchema)}</` + `script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(projectListSchema)}</` + `script>`}
	<!-- eslint-enable svelte/no-at-html-tags -->
</svelte:head>

<Header />
<main id="main-content" tabindex="-1">
	<HeroSection />
	<IntroSection />
	<ProjectsSection />
	<ApproachSection />
	<CapabilitiesSection />
	<AboutSection />
	<ContactSection />
</main>
<UpButton />
<Footer />
