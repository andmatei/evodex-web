import prisma from '../../services/prisma';

export const findAllRuns = () => {
  return prisma.run.findMany();
};

export const findRunById = (id: number) => {
  return prisma.run.findUnique({
    where: { id },
    include: {
      generations: {
        orderBy: { generation_number: 'asc' },
        include: {
          robots: {
            include: {
              parents: { include: { parent: true } },
              children: { include: { child: true } },
            },
          },
        },
      },
    },
  });
};

export const findGenerationByNumber = (runId: number, genNumber: number) => {
    return prisma.generation.findUnique({
        where: {
            run_id_generation_number: {
                run_id: runId,
                generation_number: genNumber,
            },
        },
        include: {
            robots: true,
        },
    });
};

export const findRobotById = (id: number) => {
    return prisma.robot.findUnique({
        where: { id },
        include: {
            parents: { select: { parent: true } },
            children: { select: { child: true } },
        },
    });
};
