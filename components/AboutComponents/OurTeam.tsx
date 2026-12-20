import Image from 'next/image';

const teamMembers = [
	{
		name: 'John Doe',
		role: 'CEO',
		img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=75',
	},
	{
		name: 'Jane Smith',
		role: 'Designer',
		img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=75',
	},
	{
		name: 'Alice Johnson',
		role: 'Developer',
		img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=75',
	},
	{
		name: 'Michael Brown',
		role: 'Marketing Lead',
		img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=75',
	},
];

const OurTeam = () => (
	<section className='bg-stone-50 px-6 py-20 text-center sm:px-8'>
		<div className='mx-auto max-w-7xl'>
			<p className='text-xs font-bold uppercase tracking-[0.2em] text-primary'>People behind the pieces</p>
			<h2 className='mb-3 mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl'>Meet Our Team</h2>
			<p className='mx-auto max-w-xl text-base leading-7 text-slate-600'>
				Passionate professionals dedicated to thoughtful design and quality.
			</p>
			<div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
				{teamMembers.map((member) => (
					<article key={member.name} className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg'>
						<div className='relative mx-auto h-36 w-36 overflow-hidden rounded-full ring-4 ring-rose-50'>
							<Image
								src={member.img}
								alt={member.name}
								fill
								sizes='(max-width: 640px) 144px, (max-width: 1024px) 160px, 176px'
								quality={75}
								className='object-cover'
							/>
						</div>
						<h3 className='mt-5 text-lg font-bold text-slate-900'>{member.name}</h3>
						<p className='mt-1 text-sm font-medium text-slate-500'>{member.role}</p>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default OurTeam;
