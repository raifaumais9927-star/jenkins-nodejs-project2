
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading source code from GitHub'
                checkout scm
            }
        }

        stage('Check Node.js') {
            steps {
                echo 'Checking Node.js and npm versions'
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing application dependencies'
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running Node.js application tests'
                sh 'npm test'
            }
        }

        stage('Build Completed') {
            steps {
                echo 'Node.js CI pipeline completed successfully!'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: All pipeline stages passed!'
        }

        failure {
            echo 'FAILURE: Please check the Jenkins Console Output.'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}
