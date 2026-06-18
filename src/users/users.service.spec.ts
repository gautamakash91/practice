import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
  user: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a user', async () => {
    const dto = { name: 'Akash' };
    mockPrismaService.user.create.mockResolvedValue({ id: '1', ...dto });

    const result = await service.create(dto);

    expect(mockPrismaService.user.create).toHaveBeenCalledWith({ data: dto });
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });

  it('should return all users', async () => {
    mockPrismaService.user.findMany.mockResolvedValue([
      { id: '1', name: 'Akash' },
    ]);

    const result = await service.findAll();

    expect(mockPrismaService.user.findMany).toHaveBeenCalled();
    expect(result).toHaveLength(1);
  });

  it('should return one user by id', async () => {
    mockPrismaService.user.findUnique.mockResolvedValue({
      id: '1',
      name: 'Akash',
    });

    const result = await service.findOne('1');

    expect(mockPrismaService.user.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });

  it('should update a user', async () => {
    const dto = { name: 'Akash Updated' };
    mockPrismaService.user.update.mockResolvedValue({ id: '1', ...dto });

    const result = await service.update('1', dto);

    expect(mockPrismaService.user.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: dto,
    });
    expect(result).toEqual({ id: '1', name: 'Akash Updated' });
  });

  it('should delete a user', async () => {
    mockPrismaService.user.delete.mockResolvedValue({ id: '1', name: 'Akash' });

    const result = await service.remove('1');

    expect(mockPrismaService.user.delete).toHaveBeenCalledWith({
      where: { id: '1' },
    });
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });
});
