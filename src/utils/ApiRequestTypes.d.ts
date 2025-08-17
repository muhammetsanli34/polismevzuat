interface BaseResponse {
	id: number;
	postView: string;
	date: string;
	title: string;
	image: string;
	thumbnail: string;
	url: string;
	summary: string;
	likeCount: number;
	commentCount: number;
	content: string;
	category: {
		id: number;
		name: string;
		slug: string;
	};
}

export interface StoryType extends BaseResponse {}

export interface SliderType extends BaseResponse {
	flashActive: boolean;
}

export interface CategoryType extends BaseResponse {}

export interface CategoryLazyType {
	total_page: number;
	current_page: number;
	data: CategoryType[];
}

export interface SearchType extends BaseResponse {}

export interface SubCategoryType {
	title: string;
	icon: 'Question' | 'Newspaper' | 'Comments' | 'Gavel' | 'Quran';
	category: string;
}

export interface SoruCevapType extends BaseResponse {}
export interface ForumType extends BaseResponse {}
export interface AdaylardanGelenSorularType extends BaseResponse {}
export interface GuncelHaberlerType extends BaseResponse {}
export interface KazanilanDavalarType extends BaseResponse {}
export interface BilgiType extends BaseResponse {}

export interface HomepageResponse {
	story: StoryType[];
	slider: SliderType[];
	under_slide: string;
	sub_category: SubCategoryType[];
	soru_cevap: SoruCevapType[];
	forum: ForumType[];
	adaylardan_gelen_sorular: AdaylardanGelenSorularType[];
	guncel_haberler: GuncelHaberlerType[];
	kazanilan_davalar: KazanilanDavalarType[];
	bilgi: BilgiType[];
}

interface ICommentsChildren {
	comment_ID: string;
	comment_author: string;
	comment_date_gmt: string;
	comment_content: string;
	comment_vote: { like: number; dislike: number };
	comment_children?: ICommentsChildren[];
}

interface ICommentsParent extends ICommentsChildren {}

export interface CommentsResponse {
	status: boolean;
	comment_count: number;
	comments: ICommentsParent[] | null;
}

export interface IUserComments {
	post_id: string;
	comment_id: string;
	comment: string;
	comment_status: boolean;
	thumbnail: string;
	date: string;
	post_title: string;
	url_slug: string;
}
