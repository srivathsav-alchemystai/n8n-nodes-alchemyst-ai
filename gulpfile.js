const gulp = require('gulp');

gulp.task('build:icons', () => {
	return gulp
		.src(['icons/**/*.{png,svg}'], { base: '.' })
		.pipe(gulp.dest('dist'));
});

