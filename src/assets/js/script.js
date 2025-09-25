'use strict'
window.onload = function()
{
	mainObject.init()
}

const mainObject = 
{
	overLay:document.querySelector('._overlay'),
	init()
	{
		this.header.initBurger()
		this.reviews.initReviews()
	}
}