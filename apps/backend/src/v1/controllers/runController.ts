import { Request, Response } from 'express';
import * as runService from '../services/runService';

export const getAllRuns = async (req: Request, res: Response) => {
  try {
    const runs = await runService.findAllRuns();
    res.json(runs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch runs' });
  }
};

export const getRunDetails = async (req: Request, res: Response) => {
  const runId = parseInt(req.params.runId, 10);
  try {
    const run = await runService.findRunById(runId);
    if (!run) {
      return res.status(404).json({ error: 'Run not found' });
    }
    res.json(run);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch run details' });
  }
};

export const getGenerationDetails = async (req: Request, res: Response) => {
  const runId = parseInt(req.params.runId, 10);
  const genNumber = parseInt(req.params.genNumber, 10);
  try {
    const generation = await runService.findGenerationByNumber(runId, genNumber);
     if (!generation) {
      return res.status(404).json({ error: 'Generation not found' });
    }
    res.json(generation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch generation details' });
  }
};

export const getRobotDetails = async (req: Request, res: Response) => {
  const robotId = parseInt(req.params.robotId, 10);
  try {
    const robot = await runService.findRobotById(robotId);
     if (!robot) {
      return res.status(404).json({ error: 'Robot not found' });
    }
    res.json(robot);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch robot details' });
  }
};
