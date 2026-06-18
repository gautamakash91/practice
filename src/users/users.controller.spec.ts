import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

const mockUsersService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsersService }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a user', async () => {
    const dto = { name: 'Akash' };
    mockUsersService.create.mockResolvedValue({ id: '1', ...dto });

    const result = await controller.create(dto);

    expect(mockUsersService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });

  it('should return all users', async () => {
    mockUsersService.findAll.mockResolvedValue([{ id: '1', name: 'Akash' }]);

    const result = await controller.findAll();

    expect(mockUsersService.findAll).toHaveBeenCalled();
    expect(result).toHaveLength(1);
  });

  it('should return one user by id', async () => {
    mockUsersService.findOne.mockResolvedValue({ id: '1', name: 'Akash' });

    const result = await controller.findOne('1');

    expect(mockUsersService.findOne).toHaveBeenCalledWith('1');
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });

  it('should update a user', async () => {
    const dto = { name: 'Akash Updated' };
    mockUsersService.update.mockResolvedValue({ id: '1', ...dto });

    const result = await controller.update('1', dto);

    expect(mockUsersService.update).toHaveBeenCalledWith('1', dto);
    expect(result).toEqual({ id: '1', name: 'Akash Updated' });
  });

  it('should delete a user', async () => {
    mockUsersService.remove.mockResolvedValue({ id: '1', name: 'Akash' });

    const result = await controller.remove('1');

    expect(mockUsersService.remove).toHaveBeenCalledWith('1');
    expect(result).toEqual({ id: '1', name: 'Akash' });
  });
});
