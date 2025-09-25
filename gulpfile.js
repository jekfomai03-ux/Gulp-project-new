const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const browserSync = require('browser-sync')
const twig = require('gulp-twig')
const concat = require('gulp-concat')
gulp.task('sass',()=>
{
	return gulp.src('src/assets/scss/style.scss')
	.pipe(sass({includePaths: ['src/']}).on('error', sass.logError))
	.pipe(gulp.dest('pages'))
	.pipe(browserSync.reload({stream: true}));
});
let jsPaths = ['src/assets/js/*.js', 'src/**/*.js']
gulp.task('scripts', ()=>
{
	return gulp.src(jsPaths)
	.pipe(concat('main.min.js'))
	.pipe(gulp.dest('pages'))
	.pipe(browserSync.reload({stream: true}))
})
gulp.task('twig', () =>
{
	return gulp.src('src/*.twig')
	.pipe(twig({base: 'src/'}))
	.pipe(gulp.dest('pages'))
	.pipe(browserSync.reload({stream: true}))
})
gulp.task('browser-sync', () =>
{
  browserSync({
    server: {baseDir: './pages/'},
    startPath: './index.html',
    serveStaticOptions: {extensions: ["html"] },
    ghostMode: {scroll: false },
    notify: false,
  })
})
gulp.task('watch', ()=>
{
	gulp.watch(['src/scss/**/*.scss', 'src/**/*.scss'], gulp.parallel('sass'))
	gulp.watch('src/**/*.twig', gulp.parallel('twig'))
	gulp.watch('src/**/*.js', gulp.parallel('scripts'))
})
gulp.task('default', gulp.parallel(() => process.env.NODE_ENV = 'development', 'watch', 'browser-sync', 'sass', 'scripts', 'twig',  () => console.log('dev start')));

















