mainObject.header = 
{
	burger: document.querySelector('._burger'),
	wrap:document.querySelector('._headerWrap'),
	initBurger()
	{
		// console.log('init', this.wrap)
		this.burger.addEventListener('click', () =>
		{
			this.burger.classList.toggle('active')
			this.wrap.classList.toggle('active')
			mainObject.overLay.classList.toggle('open')
		})
	}
}
