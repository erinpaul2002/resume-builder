import User, { IUser, IEducation, IExperience, IProject } from '../../lib/db/models/User';

describe('User Model', () => {
  describe('Document Creation', () => {
    it('should create a valid user with all fields', async () => {
      const userData = {
        profile: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1-555-0123',
          location: 'San Francisco, CA',
          linkedin: 'https://linkedin.com/in/johndoe',
          github: 'https://github.com/johndoe',
          photo: 'https://example.com/photo.jpg'
        },
        education: [
          {
            degree: 'Bachelor of Science in Computer Science',
            institution: 'University of California',
            year: '2018-2022',
            gpa: '3.8'
          }
        ],
        experiences: [
          {
            title: 'Software Engineer',
            company: 'Tech Corp',
            duration: 'Jan 2022 - Present',
            description: 'Developed web applications using React and Node.js'
          }
        ],
        projects: [
          {
            name: 'Resume Builder',
            description: 'A web application for creating resumes',
            technologies: ['React', 'TypeScript', 'Node.js'],
            link: 'https://github.com/johndoe/resume-builder'
          }
        ]
      };

      const user = new User(userData);
      const savedUser = await user.save();

      expect(savedUser._id).toBeDefined();
      expect(savedUser.profile.name).toBe('John Doe');
      expect(savedUser.profile.email).toBe('john.doe@example.com');
      expect(savedUser.education).toHaveLength(1);
      expect(savedUser.experiences).toHaveLength(1);
      expect(savedUser.projects).toHaveLength(1);
      expect(savedUser.createdAt).toBeDefined();
      expect(savedUser.updatedAt).toBeDefined();
    });

    it('should create a user with minimal required fields', async () => {
      const userData = {
        profile: {
          name: 'Jane Smith',
          email: 'jane.smith@example.com'
        },
        education: [],
        experiences: [],
        projects: []
      };

      const user = new User(userData);
      const savedUser = await user.save();

      expect(savedUser._id).toBeDefined();
      expect(savedUser.profile.name).toBe('Jane Smith');
      expect(savedUser.profile.email).toBe('jane.smith@example.com');
      expect(savedUser.profile.phone).toBeUndefined();
      expect(savedUser.education).toHaveLength(0);
      expect(savedUser.experiences).toHaveLength(0);
      expect(savedUser.projects).toHaveLength(0);
    });

    it('should fail to create user without required profile fields', async () => {
      const userData = {
        profile: {
          name: 'John Doe'
          // missing email
        },
        education: [],
        experiences: [],
        projects: []
      };

      const user = new User(userData);
      await expect(user.save()).rejects.toThrow();
    });

    it('should fail to create user without profile', async () => {
      const userData = {
        // missing profile
        education: [],
        experiences: [],
        projects: []
      };

      const user = new User(userData);
      await expect(user.save()).rejects.toThrow();
    });
  });

  describe('Profile Section', () => {
    it('should store all profile fields correctly', async () => {
      const profileData = {
        name: 'Alice Johnson',
        email: 'alice.johnson@example.com',
        phone: '+1-555-0199',
        location: 'New York, NY',
        linkedin: 'https://linkedin.com/in/alicejohnson',
        github: 'https://github.com/alicejohnson',
        photo: 'https://example.com/alice.jpg'
      };

      const user = new User({
        profile: profileData,
        education: [],
        experiences: [],
        projects: []
      });

      const savedUser = await user.save();

      expect(savedUser).toBeDefined();
      expect(savedUser.profile).toBeDefined();
      expect(savedUser.profile.name).toBe(profileData.name);
      expect(savedUser.profile.email).toBe(profileData.email);
      expect(savedUser.profile.phone).toBe(profileData.phone);
      expect(savedUser.profile.location).toBe(profileData.location);
      expect(savedUser.profile.linkedin).toBe(profileData.linkedin);
      expect(savedUser.profile.github).toBe(profileData.github);
      expect(savedUser.profile.photo).toBe(profileData.photo);
    });

    it('should handle profile with only required fields', async () => {
      const profileData = {
        name: 'Bob Wilson',
        email: 'bob.wilson@example.com'
      };

      const user = new User({
        profile: profileData,
        education: [],
        experiences: [],
        projects: []
      });

      const savedUser = await user.save();

      expect(savedUser.profile.name).toBe('Bob Wilson');
      expect(savedUser.profile.email).toBe('bob.wilson@example.com');
      expect(savedUser.profile.phone).toBeUndefined();
      expect(savedUser.profile.location).toBeUndefined();
      expect(savedUser.profile.linkedin).toBeUndefined();
      expect(savedUser.profile.github).toBeUndefined();
      expect(savedUser.profile.photo).toBeUndefined();
    });
  });

  describe('Education Array', () => {
    it('should store education entries correctly', async () => {
      const educationData: IEducation[] = [
        {
          degree: 'Master of Science in Software Engineering',
          institution: 'Stanford University',
          year: '2022-2024',
          gpa: '3.9'
        },
        {
          degree: 'Bachelor of Science in Computer Science',
          institution: 'UC Berkeley',
          year: '2018-2022'
        }
      ];

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: educationData,
        experiences: [],
        projects: []
      });

      const savedUser = await user.save();

      expect(savedUser.education).toHaveLength(2);
      expect(savedUser.education[0].degree).toBe('Master of Science in Software Engineering');
      expect(savedUser.education[0].gpa).toBe('3.9');
      expect(savedUser.education[1].gpa).toBeUndefined();
    });

    it('should fail to save education without required fields', async () => {
      const invalidEducation = {
        degree: 'Bachelor Degree'
        // missing institution and year
      };

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: [invalidEducation],
        experiences: [],
        projects: []
      });

      await expect(user.save()).rejects.toThrow();
    });
  });

  describe('Experiences Array', () => {
    it('should store experience entries correctly', async () => {
      const experienceData: IExperience[] = [
        {
          title: 'Senior Software Engineer',
          company: 'Google',
          duration: 'Mar 2023 - Present',
          description: 'Led development of machine learning platform serving 1M+ users'
        },
        {
          title: 'Software Engineer',
          company: 'Microsoft',
          duration: 'Jun 2020 - Feb 2023',
          description: 'Developed cloud services and improved system performance by 40%'
        }
      ];

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: [],
        experiences: experienceData,
        projects: []
      });

      const savedUser = await user.save();

      expect(savedUser.experiences).toHaveLength(2);
      expect(savedUser.experiences[0].title).toBe('Senior Software Engineer');
      expect(savedUser.experiences[0].company).toBe('Google');
      expect(savedUser.experiences[1].description).toContain('40%');
    });

    it('should fail to save experience without required fields', async () => {
      const invalidExperience = {
        title: 'Software Engineer',
        company: 'Tech Corp'
        // missing duration and description
      };

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: [],
        experiences: [invalidExperience],
        projects: []
      });

      await expect(user.save()).rejects.toThrow();
    });
  });

  describe('Projects Array', () => {
    it('should store project entries correctly', async () => {
      const projectData: IProject[] = [
        {
          name: 'AI Chat Application',
          description: 'Real-time chat app with AI-powered responses',
          technologies: ['React', 'Socket.io', 'OpenAI API'],
          link: 'https://github.com/user/ai-chat'
        },
        {
          name: 'E-commerce Platform',
          description: 'Full-stack e-commerce solution',
          technologies: ['Next.js', 'Stripe', 'PostgreSQL']
        }
      ];

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: [],
        experiences: [],
        projects: projectData
      });

      const savedUser = await user.save();

      expect(savedUser.projects).toHaveLength(2);
      expect(savedUser.projects[0].name).toBe('AI Chat Application');
      expect(savedUser.projects[0].technologies).toHaveLength(3);
      expect(savedUser.projects[0].link).toBe('https://github.com/user/ai-chat');
      expect(savedUser.projects[1].link).toBeUndefined();
    });

    it('should fail to save project without required fields', async () => {
      const invalidProject = {
        name: 'Test Project'
        // missing description
      };

      const user = new User({
        profile: { name: 'Test User', email: 'test@example.com' },
        education: [],
        experiences: [],
        projects: [invalidProject]
      });

      await expect(user.save()).rejects.toThrow();
    });
  });

  describe('Document Updates', () => {
    let user: IUser;

    beforeEach(async () => {
      user = new User({
        profile: { name: 'Update Test', email: 'update@example.com' },
        education: [],
        experiences: [],
        projects: []
      });
      await user.save();
    });

    it('should update profile information', async () => {
      user.profile.phone = '+1-555-0123';
      user.profile.location = 'Los Angeles, CA';
      await user.save();

      const updatedUser = await User.findById(user._id);
      expect(updatedUser!.profile.phone).toBe('+1-555-0123');
      expect(updatedUser!.profile.location).toBe('Los Angeles, CA');
    });

    it('should add education entries', async () => {
      const newEducation: IEducation = {
        degree: 'PhD in Computer Science',
        institution: 'MIT',
        year: '2024-2028'
      };

      user.education.push(newEducation);
      await user.save();

      const updatedUser = await User.findById(user._id);
      expect(updatedUser!.education).toHaveLength(1);
      expect(updatedUser!.education[0].degree).toBe('PhD in Computer Science');
    });

    it('should add experience entries', async () => {
      const newExperience: IExperience = {
        title: 'Tech Lead',
        company: 'Startup Inc',
        duration: 'Jan 2024 - Present',
        description: 'Leading a team of 5 developers'
      };

      user.experiences.push(newExperience);
      await user.save();

      const updatedUser = await User.findById(user._id);
      expect(updatedUser!.experiences).toHaveLength(1);
      expect(updatedUser!.experiences[0].title).toBe('Tech Lead');
    });

    it('should add project entries', async () => {
      const newProject: IProject = {
        name: 'Mobile App',
        description: 'Cross-platform mobile application',
        technologies: ['React Native', 'Firebase']
      };

      user.projects.push(newProject);
      await user.save();

      const updatedUser = await User.findById(user._id);
      expect(updatedUser!.projects).toHaveLength(1);
      expect(updatedUser!.projects[0].name).toBe('Mobile App');
    });
  });

  describe('Data Retrieval', () => {
    let user: IUser;

    beforeEach(async () => {
      user = new User({
        profile: {
          name: 'Retrieval Test',
          email: 'retrieval@example.com',
          phone: '+1-555-0124'
        },
        education: [
          {
            degree: 'Bachelor of Arts',
            institution: 'Test University',
            year: '2020-2024'
          }
        ],
        experiences: [
          {
            title: 'Developer',
            company: 'Test Corp',
            duration: '2024',
            description: 'Developing software'
          }
        ],
        projects: [
          {
            name: 'Test Project',
            description: 'A test project',
            technologies: ['JavaScript']
          }
        ]
      });
      await user.save();
    });

    it('should find user by ID', async () => {
      const foundUser = await User.findById(user._id);

      expect(foundUser).toBeTruthy();
      expect(foundUser!._id.toString()).toBe(user._id.toString());
      expect(foundUser!.profile.name).toBe('Retrieval Test');
    });

    it('should maintain data integrity', async () => {
      const foundUser = await User.findById(user._id);

      expect(foundUser!.profile.email).toBe('retrieval@example.com');
      expect(foundUser!.profile.phone).toBe('+1-555-0124');
      expect(foundUser!.education).toHaveLength(1);
      expect(foundUser!.experiences).toHaveLength(1);
      expect(foundUser!.projects).toHaveLength(1);
      expect(foundUser!.projects[0].technologies).toEqual(['JavaScript']);
    });
  });
});