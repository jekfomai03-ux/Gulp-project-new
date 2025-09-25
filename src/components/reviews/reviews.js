mainObject.reviews = 
{
	buttonLeft: document.querySelector('._BtnLeft'),
	buttonRight: document.querySelector('._BtnRight'),
	listBlock: document.querySelectorAll('._list'),
	txt: document.querySelectorAll('._txt'),

	itemWidth: null,
	stepCount: 0,
	widthCounter: 0,
	

	initReviews()
	{
		this.itemWidth = mainObject.reviews.txt[0].offsetWidth + 20
		this.buttonRight.addEventListener('click', ()=>
		{
			if (this.stepCount === this.txt.length - 1) return  
			{
				this.widthCounter += this.itemWidth 
				this.stepCount++

				this.txt.forEach((el) => 
				{
					el.style.transform = `translateX(-${this.widthCounter}px)`
				})
			}
		})
		
		this.buttonLeft.addEventListener('click', () => 
		{
			if (this.stepCount === 0) return
			this.widthCounter -= this.itemWidth
			this.stepCount-- 

			this.txt.forEach((el) => 
			{
				el.style.transform = `translateX(-${this.widthCounter}px)`
			});
		});
	}
}