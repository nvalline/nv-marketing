'use client';

import { useEffect } from 'react';

// Styles
import styles from '../../styles/components/contact/Form.module.scss';

const FORM_ID = 'yjtibqXZu6mmox2lQi5s';
const EMBED_SRC = 'https://links.nv-marketing.com/js/form_embed.js';

// GoHighLevel "Website Contact Form" embed.
// form_embed.js only scans for form iframes when it executes, so it's injected on every
// mount (rather than via next/script, which loads once per session) to keep the form
// initialized after client-side navigation to /contact.
export default function Form() {
	useEffect(() => {
		const script = document.createElement('script');
		script.src = EMBED_SRC;
		script.async = true;
		document.body.appendChild(script);

		return () => {
			script.remove();
		};
	}, []);

	return (
		<div className={styles.form}>
			<iframe
				src={`https://links.nv-marketing.com/widget/form/${FORM_ID}`}
				className={styles.form__iframe}
				id={`inline-${FORM_ID}`}
				data-layout="{'id':'INLINE'}"
				data-trigger-type='alwaysShow'
				data-trigger-value=''
				data-activation-type='alwaysActivated'
				data-activation-value=''
				data-deactivation-type='neverDeactivate'
				data-deactivation-value=''
				data-form-name='Website Contact Form'
				data-height='undefined'
				data-layout-iframe-id={`inline-${FORM_ID}`}
				data-form-id={FORM_ID}
				data-cookie-consent='true'
				data-cookie-consent-provider='auto'
				title='Website Contact Form'
			/>
		</div>
	);
}
