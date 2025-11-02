// Central demo data used across Admin so counts stay in sync
// This file converts seeds/seedData.json into lightweight objects
// shaped for OrganizationTable and UserOversightTable fallbacks.

import seed from '../../seeds/seedData.json';

// Organizations mapped to the Admin table shape
export const demoOrganizations = Array.isArray(seed?.organisations)
	? seed.organisations.map((org, idx) => ({
			id: org.org_id || `DEMO-ORG-${idx + 1}`,
			name: org.name,
			type: 'school',
			status: 'active',
			subscription: 'Trial',
			users: (org.teachers?.length || 0) + (org.students?.length || 0) + 1 /* org account */,
			evaluations: 0,
			revenue: '$0/month',
			joinDate: '—',
			contact: org.email || '—',
		}))
	: [];

// Users mapped to the Admin Users table shape
export const demoUsers = (() => {
	const arr = [];
	if (seed?.admin) {
		arr.push({
			id: `DEMO-U-ADMIN`,
			name: seed.admin.name || seed.admin.email,
			email: seed.admin.email,
			role: 'admin',
			organization: '—',
			status: 'active',
			lastLogin: '—',
			evaluations: 0,
			avatar: undefined,
			avatarAlt: 'avatar',
		});
	}
	for (const org of seed?.organisations || []) {
		// org account
		arr.push({
			id: `DEMO-U-ORG-${org.org_id || org.email}`,
			name: org.name,
			email: org.email,
			role: 'organization',
			organization: org.name,
			status: 'active',
			lastLogin: '—',
			evaluations: 0,
			avatar: undefined,
			avatarAlt: 'avatar',
		});
		// teachers
		for (const t of org.teachers || []) {
			arr.push({
				id: `DEMO-U-T-${t.email}`,
				name: t.name || t.email,
				email: t.email,
				role: 'teacher',
				organization: org.name,
				status: 'active',
				lastLogin: '—',
				evaluations: 0,
				avatar: undefined,
				avatarAlt: 'avatar',
			});
		}
		// students
		for (const s of org.students || []) {
			arr.push({
				id: `DEMO-U-S-${s.email}`,
				name: s.name || s.email,
				email: s.email,
				role: 'student',
				organization: org.name,
				status: 'active',
				lastLogin: '—',
				evaluations: 0,
				avatar: undefined,
				avatarAlt: 'avatar',
			});
		}
	}
	return arr;
})();

export const demoBilling = [];
