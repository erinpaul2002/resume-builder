import Resume from '../../lib/db/models/Resume';
import User from '../../lib/db/models/User';

describe('Resume Model', () => {
  let testUser: InstanceType<typeof User>;

  beforeEach(async () => {
    // Create a test user for resume relationships
    testUser = new User({
      profile: { name: 'Test User', email: 'test@example.com' },
      education: [],
      experiences: [],
      projects: []
    });
    await testUser.save();
  });

  describe('Document Creation', () => {
    it('should create a valid resume with all fields', async () => {
      const resumeData = {
        userId: testUser._id,
        title: 'Software Engineer at Tech Corp',
        jobDescription: 'Looking for a skilled software engineer with React and Node.js experience...',
        format: 'chronological' as const,
        sections: {
          header: {
            name: 'Test User',
            email: 'test@example.com',
            phone: '+1-555-0123',
            linkedin: 'https://linkedin.com/in/testuser',
            github: 'https://github.com/testuser',
            location: 'San Francisco, CA'
          },
          summary: 'Experienced software engineer with expertise in full-stack development...',
          experience: [
            {
              title: 'Senior Software Engineer',
              company: 'Tech Corp',
              duration: 'Jan 2022 - Present',
              description: 'Led development of React applications serving 10k+ users...'
            }
          ],
          skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'MongoDB'],
          education: [
            {
              degree: 'Bachelor of Science in Computer Science',
              institution: 'University of California',
              year: '2018-2022'
            }
          ],
          projects: [
            {
              name: 'Resume Builder',
              description: 'Web application for creating tailored resumes',
              technologies: ['React', 'TypeScript', 'Node.js']
            }
          ],
          certifications: ['AWS Certified Developer']
        },
        fullContent: '# Test User\n\nExperienced software engineer...\n\n## Experience\n\n**Senior Software Engineer** at Tech Corp (Jan 2022 - Present)\nLed development...\n\n## Skills\n\n- JavaScript\n- React\n- Node.js\n\n## Education\n\n**Bachelor of Science in Computer Science** at University of California (2018-2022)',
        edits: [],
        exported: false
      };

      const resume = new Resume(resumeData);
      const savedResume = await resume.save();

      expect(savedResume._id).toBeDefined();
      expect(savedResume.userId.toString()).toBe(testUser._id.toString());
      expect(savedResume.title).toBe('Software Engineer at Tech Corp');
      expect(savedResume.format).toBe('chronological');
      expect(savedResume.sections.header.name).toBe('Test User');
      expect(savedResume.sections.experience).toHaveLength(1);
      expect(savedResume.sections.skills).toHaveLength(5);
      expect(savedResume.sections.projects).toHaveLength(1);
      expect(savedResume.sections.certifications).toEqual(['AWS Certified Developer']);
      expect(savedResume.fullContent).toContain('# Test User');
      expect(savedResume.exported).toBe(false);
      expect(savedResume.createdAt).toBeDefined();
      expect(savedResume.updatedAt).toBeDefined();
    });

    it('should create a resume with minimal required fields', async () => {
      const resumeData = {
        userId: testUser._id,
        title: 'Developer Position',
        jobDescription: 'Seeking a developer...',
        sections: {
          header: {
            name: 'Test User',
            email: 'test@example.com'
          },
          summary: 'Software developer...',
          experience: [
            {
              title: 'Developer',
              company: 'Company',
              duration: '2023-Present',
              description: 'Developing software'
            }
          ],
          skills: ['JavaScript'],
          education: [
            {
              degree: 'Bachelor Degree',
              institution: 'University',
              year: '2020-2024'
            }
          ]
        },
        fullContent: '# Test User\n\nSoftware developer...'
      };

      const resume = new Resume(resumeData);
      const savedResume = await resume.save();

      expect(savedResume._id).toBeDefined();
      expect(savedResume.format).toBe('chronological'); // default
      expect(savedResume.exported).toBe(false);
      expect(savedResume.edits).toHaveLength(0);
      expect(savedResume.sections.projects).toEqual([]); // Mongoose defaults arrays to empty arrays
      expect(savedResume.sections.certifications).toEqual([]);
    });

    it('should fail to create resume without required fields', async () => {
      const invalidResume = {
        // missing userId, title, jobDescription, sections, fullContent
      };

      const resume = new Resume(invalidResume);
      await expect(resume.save()).rejects.toThrow();
    });

    it('should fail with invalid format', async () => {
      const resumeData = {
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        format: 'invalid' as 'chronological' | 'functional' | 'hybrid',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      };

      const resume = new Resume(resumeData);
      await expect(resume.save()).rejects.toThrow();
    });
  });

  describe('Resume Sections', () => {
    it('should store header section correctly', async () => {
      const headerData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-0199',
        linkedin: 'https://linkedin.com/in/johndoe',
        github: 'https://github.com/johndoe',
        location: 'New York, NY'
      };

      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: headerData,
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume).toBeDefined();
      expect(savedResume.sections.header.name).toBe(headerData.name);
      expect(savedResume.sections.header.email).toBe(headerData.email);
      expect(savedResume.sections.header.phone).toBe(headerData.phone);
      expect(savedResume.sections.header.linkedin).toBe(headerData.linkedin);
      expect(savedResume.sections.header.github).toBe(headerData.github);
      expect(savedResume.sections.header.location).toBe(headerData.location);
    });

    it('should store experience section correctly', async () => {
      const experienceData = [
        {
          title: 'Senior Engineer',
          company: 'Google',
          duration: '2020-2024',
          description: 'Led team of 5 engineers...'
        },
        {
          title: 'Engineer',
          company: 'Microsoft',
          duration: '2018-2020',
          description: 'Developed cloud services...'
        }
      ];

      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: experienceData,
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.sections.experience).toHaveLength(2);
      expect(savedResume.sections.experience[0].title).toBe('Senior Engineer');
      expect(savedResume.sections.experience[1].company).toBe('Microsoft');
    });

    it('should store skills section correctly', async () => {
      const skills = ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'];

      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: skills,
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.sections.skills).toEqual(skills);
    });

    it('should store education section correctly', async () => {
      const educationData = [
        {
          degree: 'PhD in Computer Science',
          institution: 'Stanford University',
          year: '2020-2024'
        },
        {
          degree: 'Master of Science',
          institution: 'UC Berkeley',
          year: '2018-2020'
        }
      ];

      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: educationData
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.sections.education).toHaveLength(2);
      expect(savedResume.sections.education[0].degree).toBe('PhD in Computer Science');
      expect(savedResume.sections.education[1].institution).toBe('UC Berkeley');
    });

    it('should handle optional projects and certifications', async () => {
      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }],
          projects: [
            {
              name: 'Test Project',
              description: 'A test project',
              technologies: ['React', 'Node.js']
            }
          ],
          certifications: ['AWS Certified', 'Google Cloud Professional']
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.sections.projects).toHaveLength(1);
      expect(savedResume.sections.projects![0].name).toBe('Test Project');
      expect(savedResume.sections.certifications).toEqual(['AWS Certified', 'Google Cloud Professional']);
    });
  });

  describe('Resume Formats', () => {
    it('should accept chronological format', async () => {
      const baseResumeData = {
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      };

      const resume = new Resume({ ...baseResumeData, format: 'chronological' });
      const savedResume = await resume.save();
      expect(savedResume.format).toBe('chronological');
    });

    it('should accept functional format', async () => {
      const baseResumeData = {
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      };

      const resume = new Resume({ ...baseResumeData, format: 'functional' });
      const savedResume = await resume.save();
      expect(savedResume.format).toBe('functional');
    });

    it('should accept hybrid format', async () => {
      const baseResumeData = {
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      };

      const resume = new Resume({ ...baseResumeData, format: 'hybrid' });
      const savedResume = await resume.save();
      expect(savedResume.format).toBe('hybrid');
    });

    it('should default to chronological format', async () => {
      const baseResumeData = {
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      };

      const resume = new Resume(baseResumeData);
      const savedResume = await resume.save();
      expect(savedResume.format).toBe('chronological');
    });
  });

  describe('Job Description Integration', () => {
    it('should store job description correctly', async () => {
      const jobDescription = `
        We are looking for a Senior Software Engineer with experience in:
        - React and TypeScript development
        - Node.js backend development
        - Cloud platforms (AWS/GCP)
        - Agile development methodologies

        Requirements:
        - 5+ years of software development experience
        - Strong problem-solving skills
        - Excellent communication abilities
      `;

      const resume = new Resume({
        userId: testUser._id,
        title: 'Senior Software Engineer',
        jobDescription: jobDescription,
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.jobDescription).toBe(jobDescription);
      expect(savedResume.title).toBe('Senior Software Engineer');
    });
  });

  describe('Editing and Tracking', () => {
    it('should track edits correctly', async () => {
      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content',
        edits: [
          {
            section: 'experience',
            change: 'Added bullet point about team leadership',
            timestamp: new Date('2024-01-15')
          },
          {
            section: 'skills',
            change: 'Added React and TypeScript',
            timestamp: new Date('2024-01-16')
          }
        ]
      });

      const savedResume = await resume.save();

      expect(savedResume.edits).toHaveLength(2);
      expect(savedResume.edits[0].section).toBe('experience');
      expect(savedResume.edits[0].change).toBe('Added bullet point about team leadership');
      expect(savedResume.edits[1].section).toBe('skills');
    });

    it('should handle export status tracking', async () => {
      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content',
        exported: true
      });

      const savedResume = await resume.save();

      expect(savedResume.exported).toBe(true);
    });

    it('should set timestamps correctly', async () => {
      const beforeCreate = new Date();
      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();
      const afterCreate = new Date();

      expect(savedResume.createdAt).toBeDefined();
      expect(savedResume.updatedAt).toBeDefined();
      expect(savedResume.createdAt.getTime()).toBeGreaterThanOrEqual(beforeCreate.getTime());
      expect(savedResume.createdAt.getTime()).toBeLessThanOrEqual(afterCreate.getTime());
    });
  });

  describe('User Relationship', () => {
    it('should link to user correctly', async () => {
      const resume = new Resume({
        userId: testUser._id,
        title: 'Test Resume',
        jobDescription: 'Test JD',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Test summary',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Test content'
      });

      const savedResume = await resume.save();

      expect(savedResume.userId.toString()).toBe(testUser._id.toString());

      // Test population
      const foundResume = await Resume.findById(savedResume._id).populate('userId');
      expect(foundResume!.userId).toBeDefined();
      expect((foundResume!.userId as InstanceType<typeof User>).profile.name).toBe('Test User');
    });

    it('should query resumes by user', async () => {
      // Create multiple resumes for the same user
      const resume1 = new Resume({
        userId: testUser._id,
        title: 'Resume 1',
        jobDescription: 'JD 1',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Summary 1',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Content 1'
      });

      const resume2 = new Resume({
        userId: testUser._id,
        title: 'Resume 2',
        jobDescription: 'JD 2',
        sections: {
          header: { name: 'Test', email: 'test@test.com' },
          summary: 'Summary 2',
          experience: [{ title: 'Test', company: 'Test', duration: '2023', description: 'Test' }],
          skills: ['Test'],
          education: [{ degree: 'Test', institution: 'Test', year: '2023' }]
        },
        fullContent: 'Content 2'
      });

      await resume1.save();
      await resume2.save();

      const userResumes = await Resume.find({ userId: testUser._id }).sort({ title: 1 });
      expect(userResumes).toHaveLength(2);
      expect(userResumes.map(r => r.title)).toEqual(['Resume 1', 'Resume 2']);
    });
  });

  describe('Full Content Generation', () => {
    it('should store full content correctly', async () => {
      const fullContent = `# John Doe

Experienced software engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies.

## Professional Experience

**Senior Software Engineer** at Tech Corp (Jan 2022 - Present)
- Led development of scalable web applications serving 100k+ users
- Implemented CI/CD pipelines reducing deployment time by 60%
- Mentored junior developers and conducted code reviews

**Software Engineer** at Startup Inc (Jun 2019 - Dec 2021)
- Built RESTful APIs using Node.js and Express
- Developed responsive React components with TypeScript
- Optimized database queries improving performance by 40%

## Skills

- JavaScript/TypeScript
- React/Next.js
- Node.js/Express
- MongoDB/PostgreSQL
- AWS/GCP
- Docker/Kubernetes

## Education

**Bachelor of Science in Computer Science** at University of California (2015-2019)
- GPA: 3.8/4.0
- Relevant Coursework: Data Structures, Algorithms, Software Engineering

## Projects

**E-commerce Platform** (2023)
- Built full-stack e-commerce solution with React and Node.js
- Integrated Stripe payment processing
- Technologies: React, Node.js, MongoDB, Stripe API
`;

      const resume = new Resume({
        userId: testUser._id,
        title: 'Senior Software Engineer',
        jobDescription: 'Senior software engineer position...',
        sections: {
          header: { name: 'John Doe', email: 'john.doe@example.com' },
          summary: 'Experienced software engineer...',
          experience: [
            {
              title: 'Senior Software Engineer',
              company: 'Tech Corp',
              duration: 'Jan 2022 - Present',
              description: 'Led development of scalable web applications...'
            }
          ],
          skills: ['JavaScript', 'React', 'Node.js'],
          education: [
            {
              degree: 'Bachelor of Science in Computer Science',
              institution: 'University of California',
              year: '2015-2019'
            }
          ],
          projects: [
            {
              name: 'E-commerce Platform',
              description: 'Built full-stack e-commerce solution...',
              technologies: ['React', 'Node.js', 'MongoDB']
            }
          ]
        },
        fullContent: fullContent
      });

      const savedResume = await resume.save();

      expect(savedResume.fullContent).toBe(fullContent);
      expect(savedResume.fullContent).toContain('# John Doe');
      expect(savedResume.fullContent).toContain('## Professional Experience');
      expect(savedResume.fullContent).toContain('## Skills');
    });
  });
});