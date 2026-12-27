export const blogArticles = [
  {
    slug: 'deploying-static-website-amazon-s3-github-actions',
    title: 'Deploying a Static Website to Amazon S3 Using GitHub Actions (CI/CD)',
    shortDescription:
      'A practical walkthrough of automating static web deployments from GitHub to Amazon S3—covering bucket configuration, GitHub repository secrets, workflow YAML, and resolving real 403 Forbidden and sync-path errors.',
    publishedDate: 'December 25, 2026',
    isoDate: '2026-12-25',
    readingTime: '6 min read',
    category: 'Cloud & DevOps',
    coverImage: '/assets/blog/s3-cicd/kinetic-live-s3.webp',
    author: 'Bishant Prasad Bidari',
    tags: ['Amazon S3', 'AWS', 'GitHub Actions', 'CI/CD', 'Static Hosting'],
    links: {
      github: 'https://github.com/Bishant-repo/sandbox_website',
      live: 'http://bishant-sandbox-website.s3-website-us-east-1.amazonaws.com/#library-anchor',
    },
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'In this project, I deployed KINETIC, a browser-based arcade gaming website, to Amazon Simple Storage Service (Amazon S3). I configured GitHub Actions so that every push to the main branch automatically triggers a workflow that synchronizes the website files to the S3 bucket—demonstrating a clean, repeatable continuous integration and continuous deployment (CI/CD) workflow.',
        ],
        bullets: [
          'Amazon S3 — static website storage and hosting',
          'GitHub — source code repository monitoring the main branch',
          'GitHub Actions — automated deployment workflow',
          'AWS credentials stored securely as encrypted GitHub repository secrets',
          'HTML, CSS, and JavaScript — static website technologies',
        ],
      },
      {
        heading: 'Step 1: Prepare the Website Project Structure',
        paragraphs: [
          'I organized the deployable website assets inside a dedicated public folder containing index.html, styles.css, and the js directory, keeping the CI/CD workflow cleanly separated inside .github/workflows/.',
        ],
        code: {
          language: 'text',
          content: `sandbox/
├── .github/
│   └── workflows/
│       └── main.yml
├── public/
│   ├── index.html
│   ├── styles.css
│   └── js/
└── README.md`,
        },
      },
      {
        heading: 'Step 2: Create and Configure the Amazon S3 Bucket',
        paragraphs: [
          'Inside the AWS Management Console, I created a general-purpose S3 bucket named bishant-sandbox-website in US East (N. Virginia), us-east-1. I enabled Static Website Hosting with index.html as the index document and reviewed Block Public Access settings so the static website endpoint could serve public objects.',
        ],
        figures: [
          {
            src: '/assets/blog/s3-cicd/s3-bucket-overview.webp',
            caption: 'Amazon S3 bucket overview in us-east-1.',
          },
          {
            src: '/assets/blog/s3-cicd/s3-static-hosting.webp',
            caption: 'Static website hosting enabled with the public bucket website endpoint.',
          },
        ],
      },
      {
        heading: 'Step 3: Store AWS Credentials as GitHub Repository Secrets',
        paragraphs: [
          'In the GitHub repository, I navigated to Settings → Secrets and variables → Actions and added AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY. Credential values must always remain private—never committed to source control or exposed in public screenshots.',
        ],
        figures: [
          {
            src: '/assets/blog/s3-cicd/github-secrets.webp',
            caption: 'Encrypted AWS credentials configured under GitHub Actions repository secrets.',
          },
        ],
      },
      {
        heading: 'Step 4: Author the GitHub Actions Workflow',
        paragraphs: [
          'I created .github/workflows/main.yml to trigger on every push to main, check out the repository, configure AWS credentials, and sync only the public/ directory to the root of the S3 bucket. Using --delete ensures stale files removed from the repository are also cleaned up in S3.',
        ],
        code: {
          language: 'yaml',
          content: `name: Upload Website

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: \${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Deploy Website to S3
        run: |
          aws s3 sync public/ s3://bishant-sandbox-website \\
            --delete \\
            --exclude ".git/*" \\
            --exclude ".github/*"`,
        },
      },
      {
        heading: 'Step 5: Push Changes and Verify the Automated Run',
        paragraphs: [
          'After staging, committing, and pushing the workflow file to main, the Upload Website workflow executed automatically under the GitHub Actions tab and completed in seconds. Opening the S3 static website hosting endpoint loaded the live KINETIC application directly from Amazon S3.',
        ],
        figures: [
          {
            src: '/assets/blog/s3-cicd/github-actions-success.webp',
            caption: 'Successful GitHub Actions workflow runs triggered on pushes to main.',
          },
          {
            src: '/assets/blog/s3-cicd/kinetic-live-s3.webp',
            caption: 'Live KINETIC static web application served directly from Amazon S3.',
          },
        ],
      },
      {
        heading: 'Errors Encountered & How I Fixed Them',
        paragraphs: [
          '1. S3 Website Returned 403 Forbidden (AccessDenied): Even after disabling Block Public Access, S3 requires an explicit bucket policy granting public read access to objects. Adding the PublicReadGetObject policy below resolved the error immediately.',
        ],
        figures: [
          {
            src: '/assets/blog/s3-cicd/s3-403-illustration.webp',
            caption: 'Illustration of the initial 403 AccessDenied response before applying the bucket policy.',
          },
        ],
        code: {
          language: 'json',
          content: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::bishant-sandbox-website/*"
    }
  ]
}`,
        },
        afterParagraphs: [
          '2. Uploading Website Files to the Bucket Root: Because the site files lived inside public/, syncing the repository root would have uploaded a nested public/ folder instead of placing index.html at the bucket root. Specifying public/ as the sync source path (aws s3 sync public/ s3://bishant-sandbox-website) placed every file cleanly at the bucket root.',
        ],
      },
      {
        heading: 'Key Takeaways',
        bullets: [
          'Hosting static web applications reliably on Amazon S3 with explicit least-scope bucket policies.',
          'Separating build/public assets cleanly from repository metadata during S3 synchronization.',
          'Storing cloud credentials strictly inside encrypted GitHub Actions repository secrets.',
          'Automating zero-manual-upload deployments on every push to main and troubleshooting IAM/S3 access behavior methodically.',
        ],
      },
    ],
  },
];
