pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running application tests...'
                bat 'node test.js'
            }
        }

        stage('Docker Check') {
            steps {
                echo 'Checking Docker...'
                bat 'docker --version'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image...'
                bat 'docker build -t student-registration-app .'
            }
        }

        stage('Deploy Container') {
            steps {
                echo 'Deploying application using Docker...'

                bat '''
                docker rm -f student-registration-container 2>NUL || echo No existing container
                docker run -d --name student-registration-container -p 3001:3000 -e PORT=3000 -e DATA_DIR=/data -v students-data:/data student-registration-app
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Checking deployed container...'
                bat 'docker ps'
                bat 'docker logs student-registration-container'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed.'
        }
    }
}