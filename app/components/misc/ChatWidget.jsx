'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

// Pages where the chat widget must not appear (includes nested routes).
// /contact has a form collecting phone numbers, which cannot share a page with the widget.
const EXCLUDED_PATHS = ['/blog', '/contact'];

const isExcluded = (pathname) =>
	EXCLUDED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));

const ChatWidget = () => {
	const pathname = usePathname();
	const hidden = isExcluded(pathname);

	// The widget stays mounted across client-side navigation. Compliance requires that it is
	// not embedded on pages with forms that collect phone numbers / SMS consent (e.g. /contact),
	// so hide it immediately and force a full page load to remove it from the page entirely.
	useEffect(() => {
		document.body.classList.toggle('hide-chat-widget', hidden);

		if (hidden && document.querySelector('chat-widget')) {
			window.location.reload();
		}
	}, [hidden]);

	// Don't load the script until the visitor reaches a page that shows the widget
	if (hidden) return null;

	return (
		<Script
			id='leadconnector-chat-widget'
			src='https://widgets.leadconnectorhq.com/loader.js'
			data-resources-url='https://widgets.leadconnectorhq.com/chat-widget/loader.js'
			data-widget-id='6b108babd277bbcbc76ca3fb'
			strategy='lazyOnload'
		/>
	);
};

export default ChatWidget;
