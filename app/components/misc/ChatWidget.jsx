'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

// Pages where the chat widget should not appear (includes nested routes)
const EXCLUDED_PATHS = ['/blog', '/contact'];

const isExcluded = (pathname) =>
	EXCLUDED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));

const ChatWidget = () => {
	const pathname = usePathname();
	const hidden = isExcluded(pathname);

	// The widget stays mounted across client-side navigation, so toggle its visibility
	useEffect(() => {
		document.body.classList.toggle('hide-chat-widget', hidden);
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
