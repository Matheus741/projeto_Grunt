module.exports = function(grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    less: {
      development: {
        files: {
          'css/style.css': 'less/style.less'
        }
      }
    },

    cssmin: {
      target: {
        files: {
          'css/style.min.css': ['css/style.css']
        }
      }
    },

    jshint: {
      files: ['Gruntfile.js', 'src/**/*.js'],
      options: {
        esversion: 6
      }
    },

    uglify: {
      target: {
        files: {
          'src/app.min.js': ['src/app.js']
        }
      }
    }
  });

  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-cssmin');
  grunt.loadNpmTasks('grunt-contrib-jshint');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  grunt.registerTask('default', ['less', 'cssmin', 'jshint', 'uglify']);
  
};