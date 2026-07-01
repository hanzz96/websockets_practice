pipeline {
    agent any

    tools {
        nodejs "Node18"
    }

    stages {

        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

    }
}