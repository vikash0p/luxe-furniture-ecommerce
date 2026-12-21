import { ChevronDown } from 'lucide-react';

const faqs = [
	{
		question: 'How can I speak with the Luxe Furniture team?',
		answer:
			'Call +91 98765 43210 or email contact@luxefurniturefaridabad.com. You can also use the message form on this page to open an email with your details.',
	},
	{
		question: 'Can I ask about a specific product?',
		answer:
			'Yes. Choose “Product question” in the form and include the product name or page link along with what you would like to know.',
	},
	{
		question: 'What should I include with an order question?',
		answer:
			'Include your order reference and a short description of the help you need. Please do not include payment details or passwords.',
	},
	{
		question: 'Where is Luxe Furniture based?',
		answer:
			'Luxe Furniture is based in Faridabad, Haryana. Contact the team for location details before planning a visit.',
	},
];

export const FAQSection = () => (
	<section aria-labelledby='faq-heading'>
		<p className='text-xs font-bold uppercase tracking-[0.18em] text-primary'>Quick answers</p>
		<h2 id='faq-heading' className='mt-2 text-2xl font-bold tracking-tight text-slate-950'>
			Frequently asked questions
		</h2>
		<div className='mt-6 divide-y divide-slate-200'>
			{faqs.map((faq) => (
				<details key={faq.question} className='group py-4 first:pt-0 last:pb-0'>
					<summary className='flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'>
						{faq.question}
						<ChevronDown
							className='h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180'
							aria-hidden='true'
						/>
					</summary>
					<p className='mt-3 pr-7 text-sm leading-6 text-slate-600'>{faq.answer}</p>
				</details>
			))}
		</div>
	</section>
);
