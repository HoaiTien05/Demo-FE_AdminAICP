import axios from 'axios';

import { MentorBookingStatus } from '../constants/mentorBooking';
import { API_URL } from '@app/core/constants';
import { MentorCreateDto, MentorUpdateDto, GetMentorsParams } from '@app/core/interface';

export const getMentorsApi = (params: GetMentorsParams) =>
  axios.get(API_URL.MENTOR, {
    params,
  });

export const getMentorV2Api = (params: GetMentorsParams) =>
  axios.get(API_URL.MENTOR_V2, {
    params,
  });

export const getMentorByIdApi = (mentorId: string) => axios.get(`${API_URL.MENTOR}/${mentorId}`);

export const createMentorApi = (mentor: MentorCreateDto) => axios.post(API_URL.MENTOR, mentor);

export const updateMentorApi = (mentorDto: MentorUpdateDto) => {
  const { id, ...data } = mentorDto;
  return axios.patch(`${API_URL.MENTOR}/${id}`, data);
};

export const getMentorStatsApi = () => axios.get(API_URL.MENTOR_STATS);

export const getMenTeeFromMentorApi = (mentorId: string) =>
  axios.get(API_URL.MENTEES_FROM_MENTOR, {
    params: {
      mentorId,
      status: [MentorBookingStatus.UPCOMING],
    },
    paramsSerializer: {
      indexes: null,
    },
  });

export const activateMentorAccountApi = async (id: number) => {
  await axios.patch(`${API_URL.MENTOR_ACTIVE}/${id}`);
};

export const deactivateMentorAccountApi = async (id: number) => {
  await axios.delete(`${API_URL.MENTOR_DEACTIVATE}/${id}`);
};
export const mentorSelfActivationApi = async (token: string) => {
  return axios.patch(API_URL.ACTIVE_MENTOR_BY_LINK, { token });
};
